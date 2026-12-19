const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError, BadRequestError } = require('../../shared/utils/CustomError');

const parseId = (val, label = 'clave') => {
    const id = parseInt(val, 10);
    if (isNaN(id)) throw new BadRequestError(`El parámetro ${label} debe ser numérico.`);
    return id;
};

const calcularTotalesTurno = (turno) => {
    const fondo = Number(turno.fondo_inicial) || 0;
    const efecVentas = Number(turno.total_efectivo_ventas) || 0;
    const ingresos = Number(turno.total_ingresos) || 0;
    const retiros = Number(turno.total_retiros) || 0;
    const devoluciones = Number(turno.total_devoluciones) || 0;

    const efectivoEsperado = Number((fondo + efecVentas + ingresos - retiros - devoluciones).toFixed(2));
    const limiteAviso = Number(turno.caja?.limite_efectivo_aviso || 0);
    const alertaLimiteEfectivo = limiteAviso > 0 && efectivoEsperado >= limiteAviso;

    return {
        efectivo_esperado: efectivoEsperado,
        limite_efectivo_aviso: limiteAviso,
        alerta_limite_efectivo: alertaLimiteEfectivo,
        total_ventas_netas: Number(
            (
                efecVentas +
                Number(turno.total_tarjeta_ventas || 0) +
                Number(turno.total_vales_ventas || 0) +
                Number(turno.total_transfer_ventas || 0) +
                Number(turno.total_credito_ventas || 0) -
                devoluciones
            ).toFixed(2)
        ),
    };
};

// --- Catálogo de Cajas (ma_caja) ---
exports.getCajas = async (cveSucursal = null) => {
    const where = cveSucursal ? { cve_sucursal: parseId(cveSucursal, 'cve_sucursal') } : {};
    return prisma.ma_caja.findMany({
        where,
        include: {
            sucursal: true,
            almacen_venta: true,
            terminal_default: { include: { proveedor: true } },
            turnos: {
                where: { estatus: 'ABIERTO' },
                include: { usuario: { select: { clave: true, username: true, nombre_completo: true } } },
                take: 1,
            },
        },
        orderBy: { clave: 'asc' },
    });
};

exports.createCaja = async (data) => {
    return prisma.ma_caja.create({
        data,
        include: { sucursal: true, almacen_venta: true, terminal_default: true },
    });
};

exports.updateCaja = async (cve, data) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_caja.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Caja ${cve} no encontrada.`);
    return prisma.ma_caja.update({
        where: { clave },
        data,
        include: { sucursal: true, almacen_venta: true, terminal_default: true },
    });
};

// --- Denominaciones ---
exports.getDenominaciones = async () => {
    return prisma.ma_denominacion.findMany({
        where: { activo: true },
        orderBy: { orden: 'asc' },
    });
};

// --- Turnos de Caja (ma_caja_turno) ---
exports.getTurnoActivo = async ({ cve_caja, cve_usuario }) => {
    const where = { estatus: 'ABIERTO' };
    if (cve_caja) where.cve_caja = parseId(cve_caja, 'cve_caja');
    else if (cve_usuario) where.cve_usuario = parseId(cve_usuario, 'cve_usuario');

    const turno = await prisma.ma_caja_turno.findFirst({
        where,
        include: {
            caja: { include: { almacen_venta: true, terminal_default: { include: { proveedor: true } } } },
            sucursal: true,
            usuario: { select: { clave: true, username: true, nombre_completo: true } },
            movimientos_caja: { orderBy: { fecha_hora: 'desc' } },
        },
        orderBy: { fecha_apertura: 'desc' },
    });

    if (!turno) return null;
    return {
        ...turno,
        resumen: calcularTotalesTurno(turno),
    };
};

exports.abrirTurno = async ({ cve_caja, fondo_inicial, observaciones }, cveUsuario) => {
    const cajaId = parseId(cve_caja, 'cve_caja');
    const caja = await prisma.ma_caja.findUnique({ where: { clave: cajaId } });
    if (!caja || !caja.status) throw new NotFoundError(`Caja ${cve_caja} no encontrada o inactiva.`);

    const turnoAbiertoCaja = await prisma.ma_caja_turno.findFirst({
        where: { cve_caja: cajaId, estatus: 'ABIERTO' },
    });
    if (turnoAbiertoCaja) {
        throw new BadRequestError(`La caja ${caja.nombre} ya tiene un turno abierto (#${turnoAbiertoCaja.clave}).`);
    }

    const turnoAbiertoUsuario = await prisma.ma_caja_turno.findFirst({
        where: { cve_usuario: cveUsuario, estatus: 'ABIERTO' },
    });
    if (turnoAbiertoUsuario) {
        throw new BadRequestError(`El usuario ya tiene un turno abierto (#${turnoAbiertoUsuario.clave}).`);
    }

    const fondo = Number(fondo_inicial) || 0;

    return prisma.$transaction(async (tx) => {
        const turno = await tx.ma_caja_turno.create({
            data: {
                cve_sucursal: caja.cve_sucursal,
                cve_caja: caja.clave,
                cve_usuario: cveUsuario,
                fondo_inicial: fondo,
                estatus: 'ABIERTO',
            },
            include: {
                caja: { include: { almacen_venta: true, terminal_default: { include: { proveedor: true } } } },
                sucursal: true,
                usuario: { select: { clave: true, username: true, nombre_completo: true } },
            },
        });

        await tx.de_caja_movimiento.create({
            data: {
                cve_turno: turno.clave,
                tipo: 'DOTACION',
                monto: fondo,
                concepto: observaciones || 'Dotación inicial de apertura de turno',
                cve_usuario_autoriza: cveUsuario,
            },
        });

        return {
            ...turno,
            resumen: calcularTotalesTurno(turno),
        };
    });
};

exports.registrarMovimientoCaja = async (cveTurno, payload, cveUsuario) => {
    const turnoId = parseId(cveTurno, 'cveTurno');
    const { tipo, monto, concepto, desglose_denominaciones, cve_usuario_autoriza } = payload;

    const turno = await prisma.ma_caja_turno.findUnique({
        where: { clave: turnoId },
        include: { caja: true },
    });
    if (!turno) throw new NotFoundError(`Turno ${cveTurno} no encontrado.`);
    if (turno.estatus !== 'ABIERTO') throw new BadRequestError('No se pueden registrar movimientos en un turno cerrado.');

    let montoFinal = Number(monto || 0);
    if (Array.isArray(desglose_denominaciones) && desglose_denominaciones.length > 0 && !montoFinal) {
        montoFinal = desglose_denominaciones.reduce(
            (acc, d) => acc + Number(d.valor || 0) * Number(d.cantidad || 0),
            0
        );
    }
    montoFinal = Number(montoFinal.toFixed(2));
    if (montoFinal <= 0) throw new BadRequestError('El monto del movimiento debe ser mayor a cero.');

    return prisma.$transaction(async (tx) => {
        const mov = await tx.de_caja_movimiento.create({
            data: {
                cve_turno: turnoId,
                tipo,
                monto: montoFinal,
                concepto,
                cve_usuario_autoriza: cve_usuario_autoriza || cveUsuario,
                desglose_denominaciones: desglose_denominaciones || null,
            },
        });

        const updateData = {};
        if (['RETIRO', 'GASTO', 'PAGO_PROVEEDOR'].includes(tipo)) {
            updateData.total_retiros = Number((Number(turno.total_retiros) + montoFinal).toFixed(2));
        } else if (['INGRESO', 'DOTACION'].includes(tipo)) {
            updateData.total_ingresos = Number((Number(turno.total_ingresos) + montoFinal).toFixed(2));
        }

        const turnoActualizado = await tx.ma_caja_turno.update({
            where: { clave: turnoId },
            data: updateData,
            include: { caja: true },
        });

        return {
            movimiento: mov,
            turno: turnoActualizado,
            resumen: calcularTotalesTurno(turnoActualizado),
        };
    });
};

exports.getCorteX = async (cveTurno) => {
    const turnoId = parseId(cveTurno, 'cveTurno');
    const turno = await prisma.ma_caja_turno.findUnique({
        where: { clave: turnoId },
        include: {
            caja: true,
            sucursal: true,
            usuario: { select: { clave: true, username: true, nombre_completo: true } },
            movimientos_caja: { orderBy: { fecha_hora: 'asc' } },
        },
    });
    if (!turno) throw new NotFoundError(`Turno ${cveTurno} no encontrado.`);

    const [ventasStats, ticketsPendientes, pagosPorMetodo, devolucionesCount] = await Promise.all([
        prisma.ma_venta.aggregate({
            where: { cve_turno: turnoId },
            _count: { clave: true },
            _sum: { subtotal: true, descuento: true, impuesto_iva: true, impuesto_ieps: true, total: true },
        }),
        prisma.ma_ticket.count({
            where: { cve_turno: turnoId, estatus_ticket: { in: ['ABIERTO', 'PAUSADO'] } },
        }),
        prisma.de_venta_pago.groupBy({
            by: ['metodo_pago'],
            where: { venta: { cve_turno: turnoId } },
            _sum: { monto: true },
            _count: { clave: true },
        }),
        prisma.ma_devolucion.count({
            where: { cve_turno: turnoId },
        }),
    ]);

    return {
        turno,
        resumen: calcularTotalesTurno(turno),
        estadisticas: {
            tickets_cobrados: ventasStats._count.clave,
            tickets_pendientes: ticketsPendientes,
            devoluciones_registradas: devolucionesCount,
            subtotal_ventas: Number(ventasStats._sum.subtotal || 0),
            descuentos_ventas: Number(ventasStats._sum.descuento || 0),
            iva_ventas: Number(ventasStats._sum.impuesto_iva || 0),
            ieps_ventas: Number(ventasStats._sum.impuesto_ieps || 0),
            total_ventas_brutas: Number(ventasStats._sum.total || 0),
            pagos_por_metodo: pagosPorMetodo.map((p) => ({
                metodo_pago: p.metodo_pago,
                cantidad_pagos: p._count.clave,
                total: Number(p._sum.monto || 0),
            })),
        },
    };
};

exports.cerrarTurno = async (cveTurno, { total_efectivo_cierre, desglose_denominaciones, forzar_cierre = false }) => {
    const turnoId = parseId(cveTurno, 'cveTurno');
    const turno = await prisma.ma_caja_turno.findUnique({
        where: { clave: turnoId },
        include: { caja: true },
    });
    if (!turno) throw new NotFoundError(`Turno ${cveTurno} no encontrado.`);
    if (turno.estatus !== 'ABIERTO') throw new BadRequestError('Este turno ya fue cerrado.');

    const ticketsAbiertosConPartidas = await prisma.ma_ticket.count({
        where: {
            cve_turno: turnoId,
            estatus_ticket: 'ABIERTO',
            partidas: { some: {} },
        },
    });
    if (ticketsAbiertosConPartidas > 0 && !forzar_cierre) {
        throw new BadRequestError(
            `Hay ${ticketsAbiertosConPartidas} ticket(s) abiertos con productos. Cóbralos, páusalos o cancélalos antes de cerrar caja.`
        );
    }

    let efectivoContado = total_efectivo_cierre !== undefined ? Number(total_efectivo_cierre) : null;
    if (efectivoContado === null && Array.isArray(desglose_denominaciones)) {
        efectivoContado = desglose_denominaciones.reduce(
            (acc, d) => acc + Number(d.valor || 0) * Number(d.cantidad || 0),
            0
        );
    }
    if (efectivoContado === null || isNaN(efectivoContado) || efectivoContado < 0) {
        throw new BadRequestError('Debe indicar el efectivo físico contado al cierre (total_efectivo_cierre o desglose_denominaciones).');
    }

    const { efectivo_esperado } = calcularTotalesTurno(turno);
    const diferencia = Number((efectivoContado - efectivo_esperado).toFixed(2));

    const turnoCerrado = await prisma.$transaction(async (tx) => {
        if (forzar_cierre && ticketsAbiertosConPartidas > 0) {
            await tx.ma_ticket.updateMany({
                where: { cve_turno: turnoId, estatus_ticket: 'ABIERTO' },
                data: { estatus_ticket: 'PAUSADO' },
            });
        }

        const cerrado = await tx.ma_caja_turno.update({
            where: { clave: turnoId },
            data: {
                fecha_cierre: new Date(),
                total_efectivo_cierre: Number(efectivoContado.toFixed(2)),
                diferencia_cierre: diferencia,
                estatus: 'CERRADO',
            },
            include: {
                caja: true,
                sucursal: true,
                usuario: { select: { clave: true, username: true, nombre_completo: true } },
                movimientos_caja: true,
            },
        });

        await tx.ma_sync_cola.create({
            data: {
                entidad: 'ma_caja_turno',
                cve_registro: cerrado.clave,
                folio_referencia: `TURNO-${cerrado.cve_sucursal}-${cerrado.clave}`,
                operacion: 'CLOSE',
                payload: {
                    clave: cerrado.clave,
                    cve_sucursal: cerrado.cve_sucursal,
                    cve_caja: cerrado.cve_caja,
                    efectivo_esperado,
                    total_efectivo_cierre: cerrado.total_efectivo_cierre,
                    diferencia_cierre: diferencia,
                },
            },
        });

        return cerrado;
    });

    const corteFinal = await exports.getCorteX(turnoCerrado.clave);
    return {
        ...corteFinal,
        diferencia_cierre: diferencia,
        efectivo_esperado,
    };
};

exports.getTurnosHistorial = async (filters = {}) => {
    const page = parseInt(filters.page, 10) || 1;
    const pageSize = parseInt(filters.pageSize, 10) || 20;
    const skip = (page - 1) * pageSize;

    const where = {};
    if (filters.cve_caja) where.cve_caja = parseId(filters.cve_caja, 'cve_caja');
    if (filters.cve_sucursal) where.cve_sucursal = parseId(filters.cve_sucursal, 'cve_sucursal');
    if (filters.estatus) where.estatus = filters.estatus;

    const [total, turnos] = await prisma.$transaction([
        prisma.ma_caja_turno.count({ where }),
        prisma.ma_caja_turno.findMany({
            where,
            include: {
                caja: true,
                sucursal: true,
                usuario: { select: { clave: true, username: true, nombre_completo: true } },
            },
            skip,
            take: pageSize,
            orderBy: { fecha_apertura: 'desc' },
        }),
    ]);

    return {
        turnos,
        pagination: { total, totalPages: Math.ceil(total / pageSize), currentPage: page, pageSize },
    };
};
