const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError, BadRequestError } = require('../../shared/utils/CustomError');
const { desglosarImpuestos } = require('../../shared/utils/taxHelper');

const parseId = (cve, label = 'clave') => {
    const id = parseInt(cve, 10);
    if (isNaN(id)) throw new BadRequestError(`El parámetro ${label} debe ser numérico.`);
    return id;
};

// --- Listas de Precios ---
exports.getListas = async () => {
    return prisma.ma_lista_precio.findMany({ orderBy: { orden: 'asc' } });
};

exports.createLista = async (data) => {
    return prisma.$transaction(async (tx) => {
        if (data.es_default) {
            await tx.ma_lista_precio.updateMany({ data: { es_default: false } });
        }
        return tx.ma_lista_precio.create({ data });
    });
};

exports.updateLista = async (cve, data) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_lista_precio.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Lista de precios ${cve} no encontrada.`);

    return prisma.$transaction(async (tx) => {
        if (data.es_default) {
            await tx.ma_lista_precio.updateMany({ where: { clave: { not: clave } }, data: { es_default: false } });
        }
        return tx.ma_lista_precio.update({ where: { clave }, data });
    });
};

// --- Precios por Producto + Auditoría ---
exports.getPreciosProducto = async (cveProducto) => {
    const clave = parseId(cveProducto, 'cveProducto');
    return prisma.de_producto_precio.findMany({
        where: { cve_producto: clave },
        include: { lista_precio: true, sucursal: true },
        orderBy: [{ cve_lista_precio: 'asc' }, { cantidad_minima: 'asc' }],
    });
};

exports.upsertPreciosProducto = async (cveProducto, precios = [], cveUsuario = null, motivo = 'Actualización de precios') => {
    const cve_producto = parseId(cveProducto, 'cveProducto');
    const producto = await prisma.ma_producto.findUnique({
        where: { clave: cve_producto },
        include: { impuesto_1: true, impuesto_2: true },
    });
    if (!producto) throw new NotFoundError(`Producto ${cveProducto} no encontrado.`);

    return prisma.$transaction(async (tx) => {
        const resultados = [];

        for (const item of precios) {
            const cve_lista_precio = parseId(item.cve_lista_precio, 'cve_lista_precio');
            const cve_sucursal = item.cve_sucursal ? parseInt(item.cve_sucursal, 10) : null;
            const cantidad_minima = Number(item.cantidad_minima ?? 1);

            const calc = desglosarImpuestos({
                precioPublico: item.precio_publico,
                precioSinImpuesto: item.precio_sin_impuesto,
                impuesto1: producto.impuesto_1,
                impuesto2: producto.impuesto_2,
            });

            const existente = await tx.de_producto_precio.findFirst({
                where: {
                    cve_producto,
                    cve_lista_precio,
                    cve_sucursal,
                    cantidad_minima,
                },
            });

            let saved;
            if (existente) {
                if (Number(existente.precio_publico) !== calc.precio_publico) {
                    await tx.de_precio_historial.create({
                        data: {
                            cve_producto,
                            cve_lista_precio,
                            precio_anterior: existente.precio_publico,
                            precio_nuevo: calc.precio_publico,
                            cve_usuario: cveUsuario,
                            motivo,
                        },
                    });
                }

                saved = await tx.de_producto_precio.update({
                    where: { clave: existente.clave },
                    data: {
                        precio_sin_impuesto: calc.precio_sin_impuesto,
                        precio_publico: calc.precio_publico,
                        margen_actual: item.margen_actual ?? existente.margen_actual,
                        status: item.status !== undefined ? Boolean(item.status) : true,
                    },
                    include: { lista_precio: true, sucursal: true },
                });
            } else {
                saved = await tx.de_producto_precio.create({
                    data: {
                        cve_producto,
                        cve_lista_precio,
                        cve_sucursal,
                        cantidad_minima,
                        precio_sin_impuesto: calc.precio_sin_impuesto,
                        precio_publico: calc.precio_publico,
                        margen_actual: item.margen_actual ?? 0,
                        status: true,
                    },
                    include: { lista_precio: true, sucursal: true },
                });

                await tx.de_precio_historial.create({
                    data: {
                        cve_producto,
                        cve_lista_precio,
                        precio_anterior: 0,
                        precio_nuevo: calc.precio_publico,
                        cve_usuario: cveUsuario,
                        motivo: 'Alta inicial de precio',
                    },
                });
            }

            resultados.push(saved);
        }

        return resultados;
    });
};

exports.getHistorialProducto = async (cveProducto) => {
    const cve_producto = parseId(cveProducto, 'cveProducto');
    return prisma.de_precio_historial.findMany({
        where: { cve_producto },
        include: {
            lista_precio: true,
            usuario: { select: { clave: true, username: true, nombre_completo: true } },
        },
        orderBy: { fecha_cambio: 'desc' },
        take: 100,
    });
};

// --- Políticas de Margen Central (de_polpr) ---
exports.getPoliticas = async (cveSucursal = null) => {
    const where = cveSucursal ? { cve_sucursal: parseId(cveSucursal, 'cve_sucursal') } : {};
    return prisma.de_polpr.findMany({
        where,
        include: { producto: true, sucursal: true, lista_precio: true },
        orderBy: { clave: 'asc' },
    });
};

exports.upsertPolitica = async (data) => {
    const cve_producto = parseId(data.cve_producto, 'cve_producto');
    const cve_sucursal = parseId(data.cve_sucursal, 'cve_sucursal');
    const cve_lista_precio = parseId(data.cve_lista_precio, 'cve_lista_precio');

    return prisma.de_polpr.upsert({
        where: {
            cve_producto_cve_sucursal_cve_lista_precio: {
                cve_producto,
                cve_sucursal,
                cve_lista_precio,
            },
        },
        update: {
            tipo_margen: data.tipo_margen || 'PORCENTAJE',
            margen_ganancia_porcentual: data.margen_ganancia_porcentual,
            fecha_inicio: data.fecha_inicio ? new Date(data.fecha_inicio) : null,
            fecha_fin: data.fecha_fin ? new Date(data.fecha_fin) : null,
            activo: data.activo !== undefined ? Boolean(data.activo) : true,
        },
        create: {
            cve_producto,
            cve_sucursal,
            cve_lista_precio,
            tipo_margen: data.tipo_margen || 'PORCENTAJE',
            margen_ganancia_porcentual: data.margen_ganancia_porcentual,
            fecha_inicio: data.fecha_inicio ? new Date(data.fecha_inicio) : null,
            fecha_fin: data.fecha_fin ? new Date(data.fecha_fin) : null,
            activo: data.activo !== undefined ? Boolean(data.activo) : true,
        },
        include: { producto: true, sucursal: true, lista_precio: true },
    });
};

// --- Promociones ---
exports.getPromociones = async (soloActivas = false) => {
    const now = new Date();
    const where = soloActivas
        ? {
              status: true,
              fecha_inicio: { lte: now },
              fecha_fin: { gte: now },
          }
        : {};

    return prisma.ma_promocion.findMany({
        where,
        include: {
            sucursal: true,
            detalles: { include: { producto: true, departamento: true, familia: true } },
        },
        orderBy: { clave: 'desc' },
    });
};

exports.createPromocion = async (payload) => {
    const { detalles = [], ...promoData } = payload;
    return prisma.$transaction(async (tx) => {
        const promo = await tx.ma_promocion.create({
            data: {
                ...promoData,
                fecha_inicio: new Date(promoData.fecha_inicio),
                fecha_fin: new Date(promoData.fecha_fin),
            },
        });

        if (detalles.length > 0) {
            await tx.de_promocion.createMany({
                data: detalles.map((d) => ({
                    cve_promocion: promo.clave,
                    cve_producto: d.cve_producto ? parseInt(d.cve_producto, 10) : null,
                    cve_departamento: d.cve_departamento ? parseInt(d.cve_departamento, 10) : null,
                    cve_familia: d.cve_familia ? parseInt(d.cve_familia, 10) : null,
                    rol: d.rol || 'APLICA',
                    cantidad_requerida: d.cantidad_requerida ?? 1,
                    cantidad_bonificada: d.cantidad_bonificada ?? 0,
                    precio_especial: d.precio_especial ?? null,
                })),
            });
        }

        return tx.ma_promocion.findUnique({
            where: { clave: promo.clave },
            include: { detalles: true, sucursal: true },
        });
    });
};

exports.updatePromocion = async (cve, payload) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_promocion.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Promoción ${cve} no encontrada.`);

    const { detalles, ...promoData } = payload;
    if (promoData.fecha_inicio) promoData.fecha_inicio = new Date(promoData.fecha_inicio);
    if (promoData.fecha_fin) promoData.fecha_fin = new Date(promoData.fecha_fin);

    return prisma.$transaction(async (tx) => {
        await tx.ma_promocion.update({ where: { clave }, data: promoData });

        if (Array.isArray(detalles)) {
            await tx.de_promocion.deleteMany({ where: { cve_promocion: clave } });
            if (detalles.length > 0) {
                await tx.de_promocion.createMany({
                    data: detalles.map((d) => ({
                        cve_promocion: clave,
                        cve_producto: d.cve_producto ? parseInt(d.cve_producto, 10) : null,
                        cve_departamento: d.cve_departamento ? parseInt(d.cve_departamento, 10) : null,
                        cve_familia: d.cve_familia ? parseInt(d.cve_familia, 10) : null,
                        rol: d.rol || 'APLICA',
                        cantidad_requerida: d.cantidad_requerida ?? 1,
                        cantidad_bonificada: d.cantidad_bonificada ?? 0,
                        precio_especial: d.precio_especial ?? null,
                    })),
                });
            }
        }

        return tx.ma_promocion.findUnique({
            where: { clave },
            include: { detalles: true, sucursal: true },
        });
    });
};

exports.deletePromocion = async (cve) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_promocion.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Promoción ${cve} no encontrada.`);
    return prisma.ma_promocion.update({ where: { clave }, data: { status: false } });
};
