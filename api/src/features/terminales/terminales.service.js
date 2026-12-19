const crypto = require('crypto');
const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError, BadRequestError } = require('../../shared/utils/CustomError');
const { getTerminalAdapter } = require('./adapters/AdapterFactory');
const { emitTerminalUpdate } = require('../../shared/config/socketManager');

const parseId = (val, label = 'clave') => {
    const id = parseInt(val, 10);
    if (isNaN(id)) throw new BadRequestError(`El parámetro ${label} debe ser numérico.`);
    return id;
};

exports.getProveedores = async () => {
    return prisma.ma_terminal_proveedor.findMany({
        where: { activo: true },
        orderBy: { clave: 'asc' },
    });
};

exports.getTerminales = async (cveSucursal = null) => {
    const where = cveSucursal ? { cve_sucursal: parseId(cveSucursal, 'cve_sucursal') } : {};
    return prisma.ma_terminal.findMany({
        where,
        include: { proveedor: true, sucursal: true },
        orderBy: [{ es_default: 'desc' }, { clave: 'asc' }],
    });
};

exports.createTerminal = async (data) => {
    return prisma.$transaction(async (tx) => {
        if (data.es_default) {
            await tx.ma_terminal.updateMany({
                where: { cve_sucursal: parseInt(data.cve_sucursal, 10) },
                data: { es_default: false },
            });
        }
        return tx.ma_terminal.create({
            data,
            include: { proveedor: true, sucursal: true },
        });
    });
};

exports.updateTerminal = async (cve, data) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_terminal.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Terminal ${cve} no encontrada.`);

    return prisma.$transaction(async (tx) => {
        if (data.es_default) {
            await tx.ma_terminal.updateMany({
                where: { cve_sucursal: data.cve_sucursal ? parseInt(data.cve_sucursal, 10) : exists.cve_sucursal, clave: { not: clave } },
                data: { es_default: false },
            });
        }
        return tx.ma_terminal.update({
            where: { clave },
            data,
            include: { proveedor: true, sucursal: true },
        });
    });
};

exports.deleteTerminal = async (cve) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_terminal.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Terminal ${cve} no encontrada.`);
    return prisma.ma_terminal.update({ where: { clave }, data: { activo: false } });
};

exports.probarConexion = async (cveTerminal) => {
    const terminal = await prisma.ma_terminal.findUnique({
        where: { clave: parseId(cveTerminal, 'cveTerminal') },
        include: { proveedor: true },
    });
    if (!terminal) throw new NotFoundError(`Terminal ${cveTerminal} no encontrada.`);

    const adapter = getTerminalAdapter(terminal);
    return adapter.probarConexion();
};

exports.iniciarCobro = async ({
    cve_terminal,
    cve_ticket = null,
    monto,
    propina = 0,
    cashback = 0,
    msi = 0,
    datos_manual = null,
}) => {
    const terminal = await prisma.ma_terminal.findUnique({
        where: { clave: parseId(cve_terminal, 'cve_terminal') },
        include: { proveedor: true },
    });
    if (!terminal || !terminal.activo) {
        throw new NotFoundError(`Terminal ${cve_terminal} no encontrada o inactiva.`);
    }

    const montoNum = Number(monto);
    if (!montoNum || montoNum <= 0) throw new BadRequestError('El monto a cobrar en terminal debe ser mayor a cero.');

    if (Number(cashback) > 0 && !terminal.permite_cashback) {
        throw new BadRequestError(`La terminal ${terminal.nombre} no tiene habilitado retiro de efectivo (cashback).`);
    }
    if (Number(msi) > 0 && !terminal.permite_msi) {
        throw new BadRequestError(`La terminal ${terminal.nombre} no tiene habilitados Meses Sin Intereses.`);
    }

    let folioReferencia = null;
    if (cve_ticket) {
        const ticket = await prisma.ma_ticket.findUnique({ where: { clave: parseId(cve_ticket, 'cve_ticket') } });
        if (!ticket) throw new NotFoundError(`Ticket ${cve_ticket} no encontrado.`);
        folioReferencia = ticket.folio_ticket;
    }

    const uuidOperacion = crypto.randomUUID();
    const transaccion = await prisma.ma_terminal_transaccion.create({
        data: {
            uuid_operacion: uuidOperacion,
            cve_terminal: terminal.clave,
            cve_ticket: cve_ticket ? parseInt(cve_ticket, 10) : null,
            tipo_operacion: 'COBRO',
            monto: montoNum,
            propina: Number(propina || 0),
            cashback: Number(cashback || 0),
            msi: Number(msi || 0),
            estatus: 'PENDIENTE',
        },
    });

    const adapter = getTerminalAdapter(terminal);
    try {
        const resAdapter = await adapter.iniciarCobro({
            uuidOperacion,
            monto: montoNum,
            propina: Number(propina || 0),
            cashback: Number(cashback || 0),
            msi: Number(msi || 0),
            folioReferencia,
            datosManual: datos_manual,
        });

        const updated = await prisma.ma_terminal_transaccion.update({
            where: { clave: transaccion.clave },
            data: {
                estatus: resAdapter.estatus || 'PROCESANDO',
                codigo_autorizacion: resAdapter.codigo_autorizacion || null,
                referencia_externa: resAdapter.referencia_externa || null,
                ultimos_4_digitos: resAdapter.ultimos_4_digitos || null,
                marca_tarjeta: resAdapter.marca_tarjeta || null,
                tipo_tarjeta: resAdapter.tipo_tarjeta || null,
                voucher_texto: resAdapter.voucher_texto || null,
                respuesta_cruda: resAdapter.respuesta_cruda || null,
            },
            include: { terminal: { include: { proveedor: true } } },
        });

        emitTerminalUpdate(terminal.clave, updated);
        return updated;
    } catch (error) {
        const failed = await prisma.ma_terminal_transaccion.update({
            where: { clave: transaccion.clave },
            data: {
                estatus: 'ERROR',
                respuesta_cruda: { error: error.message },
            },
        });
        emitTerminalUpdate(terminal.clave, failed);
        throw new BadRequestError(`Error comunicando con la terminal: ${error.message}`);
    }
};

exports.confirmarCobro = async (uuidOperacion, datosConfirmacion = {}) => {
    const trx = await prisma.ma_terminal_transaccion.findUnique({
        where: { uuid_operacion: uuidOperacion },
        include: { terminal: { include: { proveedor: true } } },
    });
    if (!trx) throw new NotFoundError(`Transacción ${uuidOperacion} no encontrada.`);
    if (['APROBADA', 'CANCELADA'].includes(trx.estatus)) {
        return trx;
    }

    const adapter = getTerminalAdapter(trx.terminal);
    const resAdapter = await adapter.confirmarCobro(trx, datosConfirmacion);

    const updated = await prisma.ma_terminal_transaccion.update({
        where: { clave: trx.clave },
        data: {
            estatus: resAdapter.estatus,
            codigo_autorizacion: resAdapter.codigo_autorizacion ?? trx.codigo_autorizacion,
            referencia_externa: resAdapter.referencia_externa ?? trx.referencia_externa,
            ultimos_4_digitos: resAdapter.ultimos_4_digitos ?? trx.ultimos_4_digitos,
            marca_tarjeta: resAdapter.marca_tarjeta ?? trx.marca_tarjeta,
            tipo_tarjeta: resAdapter.tipo_tarjeta ?? trx.tipo_tarjeta,
            msi: resAdapter.msi ?? trx.msi,
            voucher_texto: resAdapter.voucher_texto ?? trx.voucher_texto,
            respuesta_cruda: resAdapter.respuesta_cruda ?? trx.respuesta_cruda,
        },
        include: { terminal: { include: { proveedor: true } } },
    });

    emitTerminalUpdate(trx.cve_terminal, updated);
    return updated;
};

exports.consultarEstado = async (uuidOperacion) => {
    const trx = await prisma.ma_terminal_transaccion.findUnique({
        where: { uuid_operacion: uuidOperacion },
        include: { terminal: { include: { proveedor: true } } },
    });
    if (!trx) throw new NotFoundError(`Transacción ${uuidOperacion} no encontrada.`);

    if (['APROBADA', 'RECHAZADA', 'CANCELADA'].includes(trx.estatus)) {
        return trx;
    }

    const adapter = getTerminalAdapter(trx.terminal);
    const estado = await adapter.consultarEstado(trx);

    const updated = await prisma.ma_terminal_transaccion.update({
        where: { clave: trx.clave },
        data: {
            estatus: estado.estatus || trx.estatus,
            codigo_autorizacion: estado.codigo_autorizacion ?? trx.codigo_autorizacion,
            referencia_externa: estado.referencia_externa ?? trx.referencia_externa,
            ultimos_4_digitos: estado.ultimos_4_digitos ?? trx.ultimos_4_digitos,
            marca_tarjeta: estado.marca_tarjeta ?? trx.marca_tarjeta,
            tipo_tarjeta: estado.tipo_tarjeta ?? trx.tipo_tarjeta,
            voucher_texto: estado.voucher_texto ?? trx.voucher_texto,
            respuesta_cruda: estado.respuesta_cruda ?? trx.respuesta_cruda,
        },
        include: { terminal: { include: { proveedor: true } } },
    });

    if (updated.estatus !== trx.estatus) {
        emitTerminalUpdate(trx.cve_terminal, updated);
    }
    return updated;
};

exports.cancelarIntento = async (uuidOperacion) => {
    const trx = await prisma.ma_terminal_transaccion.findUnique({
        where: { uuid_operacion: uuidOperacion },
        include: { terminal: { include: { proveedor: true } } },
    });
    if (!trx) throw new NotFoundError(`Transacción ${uuidOperacion} no encontrada.`);
    if (trx.estatus === 'APROBADA') {
        throw new BadRequestError('Una transacción aprobada no puede cancelarse como intento; utiliza devolución.');
    }

    const adapter = getTerminalAdapter(trx.terminal);
    const resAdapter = await adapter.cancelarIntento(trx);

    const updated = await prisma.ma_terminal_transaccion.update({
        where: { clave: trx.clave },
        data: {
            estatus: resAdapter.estatus || 'CANCELADA',
            respuesta_cruda: resAdapter.respuesta_cruda ?? trx.respuesta_cruda,
        },
        include: { terminal: { include: { proveedor: true } } },
    });

    emitTerminalUpdate(trx.cve_terminal, updated);
    return updated;
};

exports.devolverTransaccion = async (uuidOperacion, { monto = null, motivo = 'Devolución en caja' }) => {
    const trx = await prisma.ma_terminal_transaccion.findUnique({
        where: { uuid_operacion: uuidOperacion },
        include: { terminal: { include: { proveedor: true } } },
    });
    if (!trx) throw new NotFoundError(`Transacción ${uuidOperacion} no encontrada.`);
    if (trx.estatus !== 'APROBADA') {
        throw new BadRequestError('Solo se pueden devolver transacciones en estatus APROBADA.');
    }

    const adapter = getTerminalAdapter(trx.terminal);
    const montoDev = monto ? Number(monto) : Number(trx.monto);
    const resAdapter = await adapter.devolverPago(trx, { monto: montoDev, motivo });

    const devTrx = await prisma.ma_terminal_transaccion.create({
        data: {
            uuid_operacion: crypto.randomUUID(),
            cve_terminal: trx.cve_terminal,
            cve_ticket: trx.cve_ticket,
            cve_venta: trx.cve_venta,
            tipo_operacion: 'DEVOLUCION',
            monto: montoDev,
            estatus: resAdapter.estatus || 'APROBADA',
            referencia_externa: resAdapter.referencia_externa || trx.referencia_externa,
            ultimos_4_digitos: trx.ultimos_4_digitos,
            marca_tarjeta: trx.marca_tarjeta,
            tipo_tarjeta: trx.tipo_tarjeta,
            voucher_texto: resAdapter.voucher_texto || null,
            respuesta_cruda: resAdapter.respuesta_cruda || null,
        },
        include: { terminal: { include: { proveedor: true } } },
    });

    emitTerminalUpdate(trx.cve_terminal, devTrx);
    return devTrx;
};

exports.getTransacciones = async (filters = {}) => {
    const page = parseInt(filters.page, 10) || 1;
    const pageSize = parseInt(filters.pageSize, 10) || 25;
    const skip = (page - 1) * pageSize;

    const where = {};
    if (filters.cve_terminal) where.cve_terminal = parseId(filters.cve_terminal, 'cve_terminal');
    if (filters.estatus) where.estatus = filters.estatus;
    if (filters.tipo_operacion) where.tipo_operacion = filters.tipo_operacion;

    const [total, transacciones] = await prisma.$transaction([
        prisma.ma_terminal_transaccion.count({ where }),
        prisma.ma_terminal_transaccion.findMany({
            where,
            include: {
                terminal: { include: { proveedor: true } },
                venta: { select: { clave: true, folio_venta: true, total: true } },
            },
            skip,
            take: pageSize,
            orderBy: { fecha_hora: 'desc' },
        }),
    ]);

    return {
        transacciones,
        pagination: { total, totalPages: Math.ceil(total / pageSize), currentPage: page, pageSize },
    };
};

exports.procesarWebhookMercadoPago = async (payload = {}) => {
    const intentId = payload?.data?.id || payload?.id || payload?.payment_intent_id;
    const externalRef = payload?.additional_info?.external_reference || payload?.external_reference;

    if (!intentId && !externalRef) {
        return { processed: false, reason: 'Sin identificador de payment_intent o external_reference' };
    }

    const trx = await prisma.ma_terminal_transaccion.findFirst({
        where: {
            OR: [
                ...(intentId ? [{ referencia_externa: String(intentId) }] : []),
                ...(externalRef ? [{ uuid_operacion: String(externalRef) }] : []),
            ],
        },
        include: { terminal: { include: { proveedor: true } } },
    });

    if (!trx) {
        return { processed: false, reason: 'Transacción no encontrada localmente' };
    }

    const updated = await exports.consultarEstado(trx.uuid_operacion);
    return { processed: true, uuid_operacion: updated.uuid_operacion, estatus: updated.estatus };
};
