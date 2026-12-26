const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError, BadRequestError } = require('../../shared/utils/CustomError');

const parseId = (cve, label = 'clave') => {
    const id = parseInt(cve, 10);
    if (isNaN(id)) throw new BadRequestError(`El parámetro ${label} debe ser numérico.`);
    return id;
};

const PRODUCT_INCLUDE = {
    departamento: true,
    familia: true,
    linea: true,
    marca: true,
    unidad_compra: true,
    unidad_venta: true,
    unidad_fraccion: true,
    impuesto_1: true,
    impuesto_2: true,
    codigos_alternos: { where: { status: true }, orderBy: [{ es_principal: 'desc' }, { clave: 'asc' }] },
    precios: {
        where: { status: true },
        include: { lista_precio: true, sucursal: true },
        orderBy: [{ cve_lista_precio: 'asc' }, { cantidad_minima: 'asc' }],
    },
    existencias: { include: { almacen: true } },
    proveedores: { include: { proveedor: true } },
};

exports.searchProductos = async (term = '', cveAlmacen = null) => {
    const clean = term.trim();
    // Soporta búsqueda estilo "nombre % gramaje/presentación" o múltiples palabras
    const tokens = clean
        ? clean
              .split('%')
              .map((t) => t.trim())
              .filter(Boolean)
        : [];

    const where = {
        status: true,
        ...(tokens.length > 0
            ? {
                  AND: tokens.map((token) => ({
                      OR: [
                          { nombre: { contains: token, mode: 'insensitive' } },
                          { descripcion: { contains: token, mode: 'insensitive' } },
                          { presentacion: { contains: token, mode: 'insensitive' } },
                          { codigo_interno: { contains: token, mode: 'insensitive' } },
                          { codigos_alternos: { some: { codigo_barras: { contains: token, mode: 'insensitive' }, status: true } } },
                      ],
                  })),
              }
            : {}),
    };

    const almId = cveAlmacen ? parseInt(cveAlmacen, 10) : null;

    return prisma.ma_producto.findMany({
        where,
        include: {
            ...PRODUCT_INCLUDE,
            existencias: almId ? { where: { cve_almacen: almId }, include: { almacen: true } } : PRODUCT_INCLUDE.existencias,
        },
        orderBy: { nombre: 'asc' },
        take: 50,
    });
};

exports.getPaginated = async (filters = {}) => {
    const page = parseInt(filters.page, 10) || 1;
    const pageSize = parseInt(filters.pageSize, 10) || 20;
    const skip = (page - 1) * pageSize;

    const where = {};
    if (filters.status !== undefined && filters.status !== '') {
        where.status = filters.status === 'true' || filters.status === true;
    }
    if (filters.cve_departamento) where.cve_departamento = parseInt(filters.cve_departamento, 10);
    if (filters.cve_familia) where.cve_familia = parseInt(filters.cve_familia, 10);
    if (filters.cve_marca) where.cve_marca = parseInt(filters.cve_marca, 10);
    if (filters.es_pesable !== undefined && filters.es_pesable !== '') {
        where.es_pesable = filters.es_pesable === 'true' || filters.es_pesable === true;
    }
    if (filters.term) {
        const clean = filters.term.trim();
        where.OR = [
            { nombre: { contains: clean, mode: 'insensitive' } },
            { codigo_interno: { contains: clean, mode: 'insensitive' } },
            { codigos_alternos: { some: { codigo_barras: { contains: clean, mode: 'insensitive' } } } },
        ];
    }

    const [total, productos] = await prisma.$transaction([
        prisma.ma_producto.count({ where }),
        prisma.ma_producto.findMany({
            where,
            include: PRODUCT_INCLUDE,
            skip,
            take: pageSize,
            orderBy: { nombre: 'asc' },
        }),
    ]);

    return {
        productos,
        pagination: {
            total,
            totalPages: Math.ceil(total / pageSize),
            currentPage: page,
            pageSize,
        },
    };
};

exports.getById = async (cve) => {
    const producto = await prisma.ma_producto.findUnique({
        where: { clave: parseId(cve) },
        include: PRODUCT_INCLUDE,
    });
    if (!producto) throw new NotFoundError(`Producto ${cve} no encontrado.`);
    return producto;
};

/**
 * Resuelve un código escaneado:
 * 1) Búsqueda exacta en de_producto_codigo o ma_producto.codigo_interno
 * 2) Formato de báscula EAN-13 prefijo '2': 2 + 6 dígitos SKU + 5 dígitos peso (EE.DDD kg) + dígito verificador
 */
exports.findByBarcode = async (codigoRaw, cveAlmacen = null) => {
    const codigo = (codigoRaw || '').trim().toUpperCase();
    if (!codigo) throw new BadRequestError('Código de barras requerido.');

    const almId = cveAlmacen ? parseInt(cveAlmacen, 10) : null;
    const includeWithAlm = {
        ...PRODUCT_INCLUDE,
        existencias: almId ? { where: { cve_almacen: almId }, include: { almacen: true } } : PRODUCT_INCLUDE.existencias,
    };

    const codAlt = await prisma.de_producto_codigo.findFirst({
        where: { codigo_barras: codigo, status: true, producto: { status: true } },
        include: { producto: { include: includeWithAlm } },
    });

    if (codAlt) {
        return {
            producto: codAlt.producto,
            codigo_escaneado: codigo,
            presentacion: codAlt.presentacion,
            factor_cantidad: Number(codAlt.factor_cantidad),
            cantidad_sugerida: 1,
            es_bascula: false,
        };
    }

    const byInterno = await prisma.ma_producto.findFirst({
        where: { codigo_interno: codigo, status: true },
        include: includeWithAlm,
    });

    if (byInterno) {
        return {
            producto: byInterno,
            codigo_escaneado: codigo,
            presentacion: 'PIEZA',
            factor_cantidad: 1,
            cantidad_sugerida: 1,
            es_bascula: false,
        };
    }

    // Regla de báscula / gramaje heredada de POS.php (prefijo '2' y longitud >= 12)
    if (codigo.startsWith('2') && codigo.length >= 12 && /^\d+$/.test(codigo)) {
        const skuBascula = codigo.substring(1, 7);
        const enteros = codigo.substring(7, 9);
        const decimales = codigo.substring(9, 12);
        const pesoKg = parseFloat(`${enteros}.${decimales}`);

        const prodBascula = await prisma.ma_producto.findFirst({
            where: {
                status: true,
                OR: [
                    { codigo_interno: skuBascula },
                    { codigos_alternos: { some: { codigo_barras: skuBascula, status: true } } },
                ],
            },
            include: includeWithAlm,
        });

        if (prodBascula && !isNaN(pesoKg) && pesoKg > 0) {
            return {
                producto: prodBascula,
                codigo_escaneado: codigo,
                presentacion: 'GRANEL',
                factor_cantidad: 1,
                cantidad_sugerida: pesoKg,
                es_bascula: true,
            };
        }
    }

    throw new NotFoundError(`No se encontró ningún producto con el código: ${codigo}`);
};

exports.create = async (payload) => {
    const { codigos_alternos = [], precios = [], existencias = [], ...prodData } = payload;

    return prisma.$transaction(async (tx) => {
        const producto = await tx.ma_producto.create({
            data: prodData,
        });

        if (codigos_alternos.length > 0) {
            await tx.de_producto_codigo.createMany({
                data: codigos_alternos.map((c, idx) => ({
                    cve_producto: producto.clave,
                    codigo_barras: c.codigo_barras.trim(),
                    presentacion: c.presentacion || 'PIEZA',
                    factor_cantidad: c.factor_cantidad ?? 1,
                    es_principal: c.es_principal ?? idx === 0,
                    status: true,
                })),
            });
        } else {
            await tx.de_producto_codigo.create({
                data: {
                    cve_producto: producto.clave,
                    codigo_barras: producto.codigo_interno,
                    presentacion: producto.es_pesable ? 'GRANEL' : 'PIEZA',
                    factor_cantidad: 1,
                    es_principal: true,
                    status: true,
                },
            });
        }

        if (precios.length > 0) {
            await tx.de_producto_precio.createMany({
                data: precios.map((pr) => ({
                    cve_producto: producto.clave,
                    cve_lista_precio: parseInt(pr.cve_lista_precio, 10),
                    cve_sucursal: pr.cve_sucursal ? parseInt(pr.cve_sucursal, 10) : null,
                    precio_sin_impuesto: pr.precio_sin_impuesto,
                    precio_publico: pr.precio_publico,
                    cantidad_minima: pr.cantidad_minima ?? 1,
                    margen_actual: pr.margen_actual ?? 0,
                    status: true,
                })),
            });
        }

        if (existencias.length > 0) {
            await tx.de_existencia.createMany({
                data: existencias.map((ex) => ({
                    cve_producto: producto.clave,
                    cve_almacen: parseInt(ex.cve_almacen, 10),
                    stock_actual: ex.stock_actual ?? 0,
                    stock_minimo: ex.stock_minimo ?? 0,
                    stock_maximo: ex.stock_maximo ?? 0,
                    costo_promedio: ex.costo_promedio ?? 0,
                    costo_ultimo: ex.costo_ultimo ?? 0,
                    ubicacion: ex.ubicacion || null,
                })),
            });
        }

        return tx.ma_producto.findUnique({
            where: { clave: producto.clave },
            include: PRODUCT_INCLUDE,
        });
    });
};

exports.update = async (cve, data) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_producto.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Producto ${cve} no encontrado.`);

    const { codigos_alternos, precios, existencias, ...cleanData } = data;
    return prisma.ma_producto.update({
        where: { clave },
        data: cleanData,
        include: PRODUCT_INCLUDE,
    });
};

exports.remove = async (cve) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_producto.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Producto ${cve} no encontrado.`);
    return prisma.ma_producto.update({ where: { clave }, data: { status: false } });
};

exports.addCodigoAlterno = async (cveProducto, data) => {
    const cve_producto = parseId(cveProducto, 'cveProducto');
    const prod = await prisma.ma_producto.findUnique({ where: { clave: cve_producto } });
    if (!prod) throw new NotFoundError(`Producto ${cveProducto} no encontrado.`);

    return prisma.$transaction(async (tx) => {
        if (data.es_principal) {
            await tx.de_producto_codigo.updateMany({
                where: { cve_producto },
                data: { es_principal: false },
            });
        }
        return tx.de_producto_codigo.create({
            data: {
                cve_producto,
                codigo_barras: data.codigo_barras.trim(),
                presentacion: data.presentacion || 'PIEZA',
                factor_cantidad: data.factor_cantidad ?? 1,
                es_principal: Boolean(data.es_principal),
                status: true,
            },
        });
    });
};

exports.removeCodigoAlterno = async (cveProducto, codigoId) => {
    const cve_producto = parseId(cveProducto, 'cveProducto');
    const clave = parseId(codigoId, 'codigoId');
    const cod = await prisma.de_producto_codigo.findFirst({ where: { clave, cve_producto } });
    if (!cod) throw new NotFoundError('Código alterno no encontrado para este producto.');
    return prisma.de_producto_codigo.delete({ where: { clave } });
};

exports.upsertProductoProveedor = async (cveProducto, data) => {
    const cve_producto = parseId(cveProducto, 'cveProducto');
    const cve_proveedor = parseId(data.cve_proveedor, 'cve_proveedor');
    return prisma.de_producto_proveedor.upsert({
        where: { cve_producto_cve_proveedor: { cve_producto, cve_proveedor } },
        update: {
            codigo_proveedor: data.codigo_proveedor ?? null,
            ultimo_costo: data.ultimo_costo ?? 0,
            dias_entrega: data.dias_entrega ?? 1,
            es_principal: Boolean(data.es_principal),
        },
        create: {
            cve_producto,
            cve_proveedor,
            codigo_proveedor: data.codigo_proveedor ?? null,
            ultimo_costo: data.ultimo_costo ?? 0,
            dias_entrega: data.dias_entrega ?? 1,
            es_principal: Boolean(data.es_principal),
        },
        include: { proveedor: true },
    });
};

exports.removeProductoProveedor = async (cveProducto, cveProveedor) => {
    const cve_producto = parseId(cveProducto, 'cveProducto');
    const cve_proveedor = parseId(cveProveedor, 'cveProveedor');
    return prisma.de_producto_proveedor.delete({
        where: { cve_producto_cve_proveedor: { cve_producto, cve_proveedor } },
    });
};
