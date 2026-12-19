const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError, BadRequestError } = require('../../shared/utils/CustomError');

const generarFolioMovimiento = (tipo, cveSucursal) => {
    const pref = tipo.substring(0, 3).toUpperCase();
    const ts = Date.now().toString().slice(-8);
    return `MOV-${cveSucursal}-${pref}-${ts}`;
};

exports.getExistencias = async (filters = {}) => {
    const where = { producto: { status: true } };
    if (filters.cve_almacen) where.cve_almacen = parseInt(filters.cve_almacen, 10);
    if (filters.cve_sucursal) where.almacen = { cve_sucursal: parseInt(filters.cve_sucursal, 10) };
    if (filters.cve_departamento) {
        where.producto.cve_departamento = parseInt(filters.cve_departamento, 10);
    }
    if (filters.term) {
        const clean = filters.term.trim();
        where.producto.OR = [
            { nombre: { contains: clean, mode: 'insensitive' } },
            { codigo_interno: { contains: clean, mode: 'insensitive' } },
            { codigos_alternos: { some: { codigo_barras: { contains: clean, mode: 'insensitive' } } } },
        ];
    }

    const rows = await prisma.de_existencia.findMany({
        where,
        include: {
            producto: {
                include: {
                    departamento: true,
                    marca: true,
                    unidad_venta: true,
                },
            },
            almacen: { include: { sucursal: true } },
        },
        orderBy: [{ cve_almacen: 'asc' }, { producto: { nombre: 'asc' } }],
    });

    if (filters.solo_bajo_minimo === 'true' || filters.solo_bajo_minimo === true) {
        return rows.filter((r) => Number(r.stock_actual) <= Number(r.stock_minimo));
    }

    return rows;
};

exports.getAlertasStock = async (cveAlmacen = null) => {
    return exports.getExistencias({
        cve_almacen: cveAlmacen,
        solo_bajo_minimo: true,
    });
};

exports.getKardex = async (filters = {}) => {
    const page = parseInt(filters.page, 10) || 1;
    const pageSize = parseInt(filters.pageSize, 10) || 25;
    const skip = (page - 1) * pageSize;

    const where = {};
    if (filters.cve_almacen) {
        const almId = parseInt(filters.cve_almacen, 10);
        where.OR = [{ cve_almacen: almId }, { cve_almacen_destino: almId }];
    }
    if (filters.tipo_movimiento) where.tipo_movimiento = filters.tipo_movimiento;
    if (filters.cve_producto) {
        where.detalles = { some: { cve_producto: parseInt(filters.cve_producto, 10) } };
    }
    if (filters.fecha_inicio || filters.fecha_fin) {
        where.fecha_hora = {};
        if (filters.fecha_inicio) where.fecha_hora.gte = new Date(filters.fecha_inicio);
        if (filters.fecha_fin) where.fecha_hora.lte = new Date(filters.fecha_fin);
    }

    const [total, movimientos] = await prisma.$transaction([
        prisma.ma_movim_inventario.count({ where }),
        prisma.ma_movim_inventario.findMany({
            where,
            include: {
                almacen: true,
                almacen_destino: true,
                proveedor: true,
                usuario: { select: { clave: true, username: true, nombre_completo: true } },
                detalles: { include: { producto: true } },
            },
            skip,
            take: pageSize,
            orderBy: { fecha_hora: 'desc' },
        }),
    ]);

    return {
        movimientos,
        pagination: {
            total,
            totalPages: Math.ceil(total / pageSize),
            currentPage: page,
            pageSize,
        },
    };
};

exports.registrarMovimiento = async (payload, cveUsuario) => {
    const {
        cve_almacen,
        cve_almacen_destino,
        cve_proveedor,
        tipo_movimiento,
        referencia,
        observaciones,
        detalles = [],
        permitir_negativo = false,
    } = payload;

    if (!detalles.length) {
        throw new BadRequestError('El movimiento debe incluir al menos un producto.');
    }

    const almacenOrigen = await prisma.ma_almacen.findUnique({ where: { clave: parseInt(cve_almacen, 10) } });
    if (!almacenOrigen) throw new NotFoundError(`Almacén origen ${cve_almacen} no encontrado.`);

    if (tipo_movimiento === 'TRASPASO') {
        if (!cve_almacen_destino || parseInt(cve_almacen_destino, 10) === almacenOrigen.clave) {
            throw new BadRequestError('Un traspaso requiere un almacén destino distinto al origen.');
        }
        const almacenDest = await prisma.ma_almacen.findUnique({ where: { clave: parseInt(cve_almacen_destino, 10) } });
        if (!almacenDest) throw new NotFoundError(`Almacén destino ${cve_almacen_destino} no encontrado.`);
    }

    return prisma.$transaction(async (tx) => {
        const detallesCreados = [];

        for (const item of detalles) {
            const cve_producto = parseInt(item.cve_producto, 10);
            const cantidad = Number(item.cantidad);
            if (!cantidad || cantidad <= 0) {
                throw new BadRequestError(`La cantidad para el producto ${cve_producto} debe ser mayor a cero.`);
            }

            let existOrigen = await tx.de_existencia.findUnique({
                where: { cve_producto_cve_almacen: { cve_producto, cve_almacen: almacenOrigen.clave } },
            });

            if (!existOrigen) {
                existOrigen = await tx.de_existencia.create({
                    data: { cve_producto, cve_almacen: almacenOrigen.clave, stock_actual: 0 },
                });
            }

            const stockActual = Number(existOrigen.stock_actual);
            const costoActual = Number(existOrigen.costo_promedio);
            const costoUnit = item.costo_unitario !== undefined ? Number(item.costo_unitario) : costoActual;

            if (['ENTRADA_COMPRA', 'AJUSTE_MAS', 'DEVOLUCION'].includes(tipo_movimiento)) {
                const nuevoStock = Number((stockActual + cantidad).toFixed(4));
                let nuevoCostoPromedio = costoActual;

                if (tipo_movimiento === 'ENTRADA_COMPRA' && costoUnit > 0) {
                    const valorAnterior = Math.max(0, stockActual) * costoActual;
                    const valorEntrada = cantidad * costoUnit;
                    const denom = Math.max(0, stockActual) + cantidad;
                    nuevoCostoPromedio = denom > 0 ? Number(((valorAnterior + valorEntrada) / denom).toFixed(4)) : costoUnit;
                }

                await tx.de_existencia.update({
                    where: { clave: existOrigen.clave },
                    data: {
                        stock_actual: nuevoStock,
                        costo_promedio: nuevoCostoPromedio,
                        ...(tipo_movimiento === 'ENTRADA_COMPRA'
                            ? { costo_ultimo: costoUnit, fecha_ultima_compra: new Date() }
                            : {}),
                    },
                });

                if (tipo_movimiento === 'ENTRADA_COMPRA' && cve_proveedor && costoUnit > 0) {
                    await tx.de_producto_proveedor.upsert({
                        where: {
                            cve_producto_cve_proveedor: {
                                cve_producto,
                                cve_proveedor: parseInt(cve_proveedor, 10),
                            },
                        },
                        update: { ultimo_costo: costoUnit },
                        create: {
                            cve_producto,
                            cve_proveedor: parseInt(cve_proveedor, 10),
                            ultimo_costo: costoUnit,
                        },
                    });
                }
            } else if (['SALIDA_VENTA', 'AJUSTE_MENOS', 'MERMA', 'TRASPASO'].includes(tipo_movimiento)) {
                if (!permitir_negativo && stockActual < cantidad) {
                    throw new BadRequestError(
                        `Stock insuficiente para producto ${cve_producto} en ${almacenOrigen.nombre}. Disponible: ${stockActual}, solicitado: ${cantidad}.`
                    );
                }

                await tx.de_existencia.update({
                    where: { clave: existOrigen.clave },
                    data: {
                        stock_actual: Number((stockActual - cantidad).toFixed(4)),
                        ...(tipo_movimiento === 'SALIDA_VENTA' ? { fecha_ultima_venta: new Date() } : {}),
                    },
                });

                if (tipo_movimiento === 'TRASPASO') {
                    const destId = parseInt(cve_almacen_destino, 10);
                    let existDest = await tx.de_existencia.findUnique({
                        where: { cve_producto_cve_almacen: { cve_producto, cve_almacen: destId } },
                    });
                    if (!existDest) {
                        await tx.de_existencia.create({
                            data: {
                                cve_producto,
                                cve_almacen: destId,
                                stock_actual: cantidad,
                                costo_promedio: costoActual,
                                costo_ultimo: Number(existOrigen.costo_ultimo),
                            },
                        });
                    } else {
                        await tx.de_existencia.update({
                            where: { clave: existDest.clave },
                            data: { stock_actual: Number((Number(existDest.stock_actual) + cantidad).toFixed(4)) },
                        });
                    }
                }
            } else {
                throw new BadRequestError(`Tipo de movimiento no soportado: ${tipo_movimiento}`);
            }

            detallesCreados.push({
                cve_producto,
                cantidad,
                costo_unitario: costoUnit,
                subtotal: Number((cantidad * costoUnit).toFixed(2)),
                lote: item.lote || null,
                fecha_caducidad: item.fecha_caducidad ? new Date(item.fecha_caducidad) : null,
            });
        }

        return tx.ma_movim_inventario.create({
            data: {
                folio: generarFolioMovimiento(tipo_movimiento, almacenOrigen.cve_sucursal),
                cve_sucursal: almacenOrigen.cve_sucursal,
                cve_almacen: almacenOrigen.clave,
                cve_almacen_destino: cve_almacen_destino ? parseInt(cve_almacen_destino, 10) : null,
                cve_proveedor: cve_proveedor ? parseInt(cve_proveedor, 10) : null,
                cve_usuario: cveUsuario,
                tipo_movimiento,
                referencia: referencia || null,
                observaciones: observaciones || null,
                detalles: { create: detallesCreados },
            },
            include: {
                almacen: true,
                almacen_destino: true,
                detalles: { include: { producto: true } },
            },
        });
    });
};

exports.aplicarConteoFisico = async ({ cve_almacen, conteos = [], observaciones }, cveUsuario) => {
    const almId = parseInt(cve_almacen, 10);
    const almacen = await prisma.ma_almacen.findUnique({ where: { clave: almId } });
    if (!almacen) throw new NotFoundError(`Almacén ${cve_almacen} no encontrado.`);

    const positivos = [];
    const negativos = [];

    for (const c of conteos) {
        const cve_producto = parseInt(c.cve_producto, 10);
        const fisico = Number(c.cantidad_fisica);
        const exist = await prisma.de_existencia.findUnique({
            where: { cve_producto_cve_almacen: { cve_producto, cve_almacen: almId } },
        });
        const actual = exist ? Number(exist.stock_actual) : 0;
        const diff = Number((fisico - actual).toFixed(4));
        if (diff > 0) positivos.push({ cve_producto, cantidad: diff });
        else if (diff < 0) negativos.push({ cve_producto, cantidad: Math.abs(diff) });
    }

    const movimientos = [];
    if (positivos.length > 0) {
        movimientos.push(
            await exports.registrarMovimiento(
                {
                    cve_almacen: almId,
                    tipo_movimiento: 'AJUSTE_MAS',
                    referencia: 'CONTEO_FISICO',
                    observaciones: observaciones || 'Ajuste positivo por conteo físico',
                    detalles: positivos,
                },
                cveUsuario
            )
        );
    }
    if (negativos.length > 0) {
        movimientos.push(
            await exports.registrarMovimiento(
                {
                    cve_almacen: almId,
                    tipo_movimiento: 'AJUSTE_MENOS',
                    referencia: 'CONTEO_FISICO',
                    observaciones: observaciones || 'Ajuste negativo por conteo físico',
                    detalles: negativos,
                    permitir_negativo: true,
                },
                cveUsuario
            )
        );
    }

    return {
        ajustes_positivos: positivos.length,
        ajustes_negativos: negativos.length,
        movimientos,
    };
};
