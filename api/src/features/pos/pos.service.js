const crypto = require('crypto');
const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError, BadRequestError } = require('../../shared/utils/CustomError');
const pricingEngine = require('../precios/pricingEngine.service');
const { desglosarImpuestos } = require('../../shared/utils/taxHelper');

const parseId = (val, label = 'clave') => {
    const id = parseInt(val, 10);
    if (isNaN(id)) throw new BadRequestError(`El parámetro ${label} debe ser numérico.`);
    return id;
};

const FORMA_PAGO_SAT_MAP = {
    EFECTIVO: '01',
    TRANSFERENCIA: '03',
    TARJETA_CREDITO: '04',
    VALES: '08',
    TARJETA_DEBITO: '28',
    CREDITO_CLIENTE: '99',
    NOTA_CREDITO: '17',
};

const TICKET_INCLUDE = {
    sucursal: true,
    caja: true,
    cliente: true,
    lista_precio: true,
    usuario: { select: { clave: true, username: true, nombre_completo: true } },
    partidas: {
        include: {
            producto: {
                include: {
                    unidad_venta: true,
                    impuesto_1: true,
                    impuesto_2: true,
                },
            },
            lista_precio: true,
            promocion: true,
        },
        orderBy: { clave: 'asc' },
    },
};

const VENTA_INCLUDE = {
    sucursal: true,
    caja: true,
    cliente: true,
    usuario: { select: { clave: true, username: true, nombre_completo: true } },
    partidas: { include: { producto: true, promocion: true }, orderBy: { clave: 'asc' } },
    pagos: { include: { terminal: { include: { proveedor: true } }, transaccion_terminal: true } },
    devoluciones: { include: { partidas: true } },
};

const recalcularYActualizarTicket = async (cveTicket) => {
    const ticket = await prisma.ma_ticket.findUnique({
        where: { clave: cveTicket },
        include: { caja: true, partidas: true },
    });
    if (!ticket) throw new NotFoundError(`Ticket ${cveTicket} no encontrado.`);

    if (ticket.partidas.length === 0) {
        return prisma.ma_ticket.update({
            where: { clave: cveTicket },
            data: { subtotal: 0, descuento: 0, impuesto_iva: 0, impuesto_ieps: 0, total: 0 },
            include: TICKET_INCLUDE,
        });
    }

    const itemsInput = ticket.partidas.map((p) => ({
        codigo: p.codigo_escaneado || null,
        cve_producto: p.cve_producto,
        cantidad: Number(p.cantidad),
    }));

    const cotizacion = await pricingEngine.cotizarCarrito({
        items: itemsInput,
        cve_sucursal: ticket.cve_sucursal,
        cve_almacen: ticket.caja.cve_almacen_venta,
        cve_cliente: ticket.cve_cliente,
        cve_lista_precio: ticket.cve_lista_precio,
    });

    await prisma.$transaction(async (tx) => {
        for (let i = 0; i < ticket.partidas.length; i++) {
            const partida = ticket.partidas[i];
            const calc = cotizacion.partidas[i];
            await tx.de_ticket.update({
                where: { clave: partida.clave },
                data: {
                    presentacion: calc.presentacion,
                    factor_conversion: calc.factor_conversion,
                    cve_lista_precio: calc.cve_lista_precio,
                    precio_unitario: calc.precio_unitario,
                    descuento_linea: calc.descuento_linea,
                    subtotal: calc.subtotal,
                    impuesto_iva: calc.impuesto_iva,
                    impuesto_ieps: calc.impuesto_ieps,
                    total: calc.total,
                    cve_promocion: calc.cve_promocion,
                },
            });
        }

        await tx.ma_ticket.update({
            where: { clave: cveTicket },
            data: {
                subtotal: cotizacion.resumen.subtotal,
                descuento: cotizacion.resumen.descuento_total,
                impuesto_iva: cotizacion.resumen.impuesto_iva,
                impuesto_ieps: cotizacion.resumen.impuesto_ieps,
                total: cotizacion.resumen.total,
            },
        });
    });

    return prisma.ma_ticket.findUnique({ where: { clave: cveTicket }, include: TICKET_INCLUDE });
};

// --- Gestión de Tickets (Carrito / Pausados / Cotizaciones) ---
exports.crearTicket = async ({ cve_caja, cve_cliente = null, cve_lista_precio = null, estatus_ticket = 'ABIERTO', notas = null }, cveUsuario) => {
    const cajaId = parseId(cve_caja, 'cve_caja');
    const turno = await prisma.ma_caja_turno.findFirst({
        where: { cve_caja: cajaId, estatus: 'ABIERTO' },
        include: { caja: true },
    });
    if (!turno) {
        throw new BadRequestError('La caja no tiene un turno abierto. Abre un turno antes de iniciar un ticket.');
    }

    const uuid_local = crypto.randomUUID();
    const folio_ticket = `TKT-${turno.cve_sucursal}-${turno.caja.codigo}-${Date.now().toString().slice(-6)}`;

    return prisma.ma_ticket.create({
        data: {
            folio_ticket,
            uuid_local,
            cve_sucursal: turno.cve_sucursal,
            cve_caja: cajaId,
            cve_turno: turno.clave,
            cve_usuario: cveUsuario,
            cve_cliente: cve_cliente ? parseId(cve_cliente, 'cve_cliente') : null,
            cve_lista_precio: cve_lista_precio ? parseId(cve_lista_precio, 'cve_lista_precio') : null,
            estatus_ticket,
            notas,
        },
        include: TICKET_INCLUDE,
    });
};

exports.getTickets = async (filters = {}) => {
    const where = {};
    if (filters.cve_caja) where.cve_caja = parseId(filters.cve_caja, 'cve_caja');
    if (filters.cve_turno) where.cve_turno = parseId(filters.cve_turno, 'cve_turno');
    if (filters.estatus_ticket) where.estatus_ticket = filters.estatus_ticket;
    else where.estatus_ticket = { in: ['ABIERTO', 'PAUSADO', 'COTIZACION'] };

    return prisma.ma_ticket.findMany({
        where,
        include: TICKET_INCLUDE,
        orderBy: { fecha_hora: 'desc' },
        take: 50,
    });
};

exports.getTicketById = async (cveTicket) => {
    const ticket = await prisma.ma_ticket.findUnique({
        where: { clave: parseId(cveTicket, 'cveTicket') },
        include: TICKET_INCLUDE,
    });
    if (!ticket) throw new NotFoundError(`Ticket ${cveTicket} no encontrado.`);
    return ticket;
};

exports.agregarItemTicket = async (cveTicket, { codigo = null, cve_producto = null, cantidad = 1, notas = null, nueva_linea = false }) => {
    const ticketId = parseId(cveTicket, 'cveTicket');
    const ticket = await prisma.ma_ticket.findUnique({
        where: { clave: ticketId },
        include: { caja: true, partidas: true },
    });
    if (!ticket) throw new NotFoundError(`Ticket ${cveTicket} no encontrado.`);
    if (['COBRADO', 'CANCELADO'].includes(ticket.estatus_ticket)) {
        throw new BadRequestError(`El ticket ${ticket.folio_ticket} se encuentra ${ticket.estatus_ticket} y no admite cambios.`);
    }

    const itemRes = await pricingEngine.resolverItem({
        codigo,
        cve_producto,
        cantidad,
        cve_sucursal: ticket.cve_sucursal,
        cve_almacen: ticket.caja.cve_almacen_venta,
        cve_cliente: ticket.cve_cliente,
        cve_lista_precio: ticket.cve_lista_precio,
    });

    const existente = !nueva_linea && !itemRes.es_bascula
        ? ticket.partidas.find(
              (p) =>
                  p.cve_producto === itemRes.cve_producto &&
                  p.codigo_escaneado === itemRes.codigo_escaneado &&
                  p.presentacion === itemRes.presentacion
          )
        : null;

    if (existente) {
        const nuevaCant = Number((Number(existente.cantidad) + Number(itemRes.cantidad)).toFixed(4));
        await prisma.de_ticket.update({
            where: { clave: existente.clave },
            data: { cantidad: nuevaCant, ...(notas ? { notas } : {}) },
        });
    } else {
        await prisma.de_ticket.create({
            data: {
                cve_ticket: ticketId,
                cve_producto: itemRes.cve_producto,
                codigo_escaneado: itemRes.codigo_escaneado,
                presentacion: itemRes.presentacion,
                factor_conversion: itemRes.factor_conversion,
                cantidad: itemRes.cantidad,
                cve_lista_precio: itemRes.cve_lista_precio,
                precio_unitario: itemRes.precio_unitario,
                descuento_linea: itemRes.descuento_linea,
                subtotal: itemRes.subtotal,
                impuesto_iva: itemRes.impuesto_iva,
                impuesto_ieps: itemRes.impuesto_ieps,
                total: itemRes.total,
                cve_promocion: itemRes.cve_promocion,
                notas,
            },
        });
    }

    return recalcularYActualizarTicket(ticketId);
};

exports.actualizarItemTicket = async (cveTicket, itemId, { cantidad, notas }) => {
    const ticketId = parseId(cveTicket, 'cveTicket');
    const partidaId = parseId(itemId, 'itemId');

    const ticket = await prisma.ma_ticket.findUnique({ where: { clave: ticketId } });
    if (!ticket) throw new NotFoundError(`Ticket ${cveTicket} no encontrado.`);
    if (['COBRADO', 'CANCELADO'].includes(ticket.estatus_ticket)) {
        throw new BadRequestError(`El ticket ${ticket.folio_ticket} no puede modificarse.`);
    }

    const partida = await prisma.de_ticket.findFirst({ where: { clave: partidaId, cve_ticket: ticketId } });
    if (!partida) throw new NotFoundError('Partida no encontrada en este ticket.');

    if (cantidad !== undefined && Number(cantidad) <= 0) {
        await prisma.de_ticket.delete({ where: { clave: partidaId } });
    } else {
        await prisma.de_ticket.update({
            where: { clave: partidaId },
            data: {
                ...(cantidad !== undefined ? { cantidad: Number(cantidad) } : {}),
                ...(notas !== undefined ? { notas } : {}),
            },
        });
    }

    return recalcularYActualizarTicket(ticketId);
};

exports.eliminarItemTicket = async (cveTicket, itemId) => {
    return exports.actualizarItemTicket(cveTicket, itemId, { cantidad: 0 });
};

exports.actualizarTicketCabecera = async (cveTicket, { estatus_ticket, cve_cliente, cve_lista_precio, notas }) => {
    const ticketId = parseId(cveTicket, 'cveTicket');
    const ticket = await prisma.ma_ticket.findUnique({ where: { clave: ticketId } });
    if (!ticket) throw new NotFoundError(`Ticket ${cveTicket} no encontrado.`);
    if (ticket.estatus_ticket === 'COBRADO') {
        throw new BadRequestError('Un ticket ya cobrado no puede cambiar de estatus o cliente.');
    }

    await prisma.ma_ticket.update({
        where: { clave: ticketId },
        data: {
            ...(estatus_ticket !== undefined ? { estatus_ticket } : {}),
            ...(cve_cliente !== undefined ? { cve_cliente: cve_cliente ? parseId(cve_cliente, 'cve_cliente') : null } : {}),
            ...(cve_lista_precio !== undefined ? { cve_lista_precio: cve_lista_precio ? parseId(cve_lista_precio, 'cve_lista_precio') : null } : {}),
            ...(notas !== undefined ? { notas } : {}),
        },
    });

    return recalcularYActualizarTicket(ticketId);
};

// --- Cobro Atómico con Pagos Mixtos ---
exports.cobrarTicket = async (cveTicket, { pagos = [], descuento_global_pct = 0, permitir_stock_negativo = false }, cveUsuario) => {
    const ticketId = parseId(cveTicket, 'cveTicket');

    const ticket = await prisma.ma_ticket.findUnique({
        where: { clave: ticketId },
        include: { caja: true, turno: true, cliente: true, partidas: true },
    });
    if (!ticket) throw new NotFoundError(`Ticket ${cveTicket} no encontrado.`);
    if (ticket.estatus_ticket === 'COBRADO') throw new BadRequestError('Este ticket ya fue cobrado.');
    if (ticket.estatus_ticket === 'CANCELADO') throw new BadRequestError('No se puede cobrar un ticket cancelado.');
    if (!ticket.partidas.length) throw new BadRequestError('El ticket no tiene productos.');
    if (ticket.turno.estatus !== 'ABIERTO') throw new BadRequestError('El turno de la caja no está abierto.');
    if (!pagos.length) throw new BadRequestError('Debe especificar al menos un método de pago.');

    // Cotización final definitiva antes de sellar la venta
    const cotizacion = await pricingEngine.cotizarCarrito({
        items: ticket.partidas.map((p) => ({
            codigo: p.codigo_escaneado || null,
            cve_producto: p.cve_producto,
            cantidad: Number(p.cantidad),
        })),
        cve_sucursal: ticket.cve_sucursal,
        cve_almacen: ticket.caja.cve_almacen_venta,
        cve_cliente: ticket.cve_cliente,
        cve_lista_precio: ticket.cve_lista_precio,
        descuento_global_pct,
    });

    const totalVenta = cotizacion.resumen.total;
    let totalAplicadoPagos = 0;
    let totalCambio = 0;
    let totalEfectivoNeto = 0;
    let totalTarjeta = 0;
    let totalVales = 0;
    let totalTransfer = 0;
    let totalCredito = 0;
    let totalRecibidoBruto = 0;

    for (const p of pagos) {
        const monto = Number(p.monto);
        if (!monto || monto <= 0) throw new BadRequestError('Cada pago debe tener un monto mayor a cero.');
        totalAplicadoPagos += monto;

        const recibido = p.monto_recibido !== undefined ? Number(p.monto_recibido) : monto;
        totalRecibidoBruto += recibido;

        if (p.metodo_pago === 'EFECTIVO') {
            if (recibido < monto) {
                throw new BadRequestError('El efectivo recibido no puede ser menor al monto aplicado.');
            }
            const cambioPago = Number((recibido - monto).toFixed(2));
            totalCambio += cambioPago;
            totalEfectivoNeto += monto;
        } else if (['TARJETA_DEBITO', 'TARJETA_CREDITO'].includes(p.metodo_pago)) {
            totalTarjeta += monto;
        } else if (p.metodo_pago === 'VALES') {
            totalVales += monto;
        } else if (p.metodo_pago === 'TRANSFERENCIA') {
            totalTransfer += monto;
        } else if (p.metodo_pago === 'CREDITO_CLIENTE') {
            totalCredito += monto;
        }
    }

    if (Number(totalAplicadoPagos.toFixed(2)) < Number(totalVenta.toFixed(2))) {
        throw new BadRequestError(
            `El monto de los pagos ($${totalAplicadoPagos.toFixed(2)}) es menor al total de la venta ($${totalVenta.toFixed(2)}).`
        );
    }

    // Validar crédito si aplica
    if (totalCredito > 0) {
        if (!ticket.caja.permite_credito) {
            throw new BadRequestError(`La caja ${ticket.caja.nombre} no tiene autorizadas ventas a crédito.`);
        }
        if (!ticket.cliente || ticket.cliente.rfc === 'XAXX010101000') {
            throw new BadRequestError('Para vender a crédito debe asignar un cliente distinto a Público en General.');
        }
        const nuevoSaldo = Number(ticket.cliente.saldo_actual) + totalCredito;
        if (nuevoSaldo > Number(ticket.cliente.limite_credito)) {
            throw new BadRequestError(
                `El crédito excede el límite autorizado ($${Number(ticket.cliente.limite_credito).toFixed(2)}). Saldo actual: $${Number(ticket.cliente.saldo_actual).toFixed(2)}.`
            );
        }
    }

    // Validar transacciones de terminal vinculadas
    for (const p of pagos) {
        if (p.cve_transaccion_terminal) {
            const trx = await prisma.ma_terminal_transaccion.findUnique({
                where: { clave: parseId(p.cve_transaccion_terminal, 'cve_transaccion_terminal') },
            });
            if (!trx || trx.estatus !== 'APROBADA') {
                throw new BadRequestError(`La transacción de terminal #${p.cve_transaccion_terminal} no está APROBADA.`);
            }
        }
    }

    // Determinar forma de pago SAT dominante (pago de mayor monto)
    const pagoDominante = [...pagos].sort((a, b) => Number(b.monto) - Number(a.monto))[0];
    const formaPagoSat = FORMA_PAGO_SAT_MAP[pagoDominante.metodo_pago] || '99';
    const metodoPagoSat = totalCredito > 0 ? 'PPD' : 'PUE';

    return prisma.$transaction(async (tx) => {
        // 1. Generar folio consecutivo único con prefijo de sucursal
        const conteoSucursal = await tx.ma_venta.count({ where: { cve_sucursal: ticket.cve_sucursal } });
        const consecutivo = String(conteoSucursal + 1).padStart(6, '0');
        const folio_venta = `${ticket.cve_sucursal}${consecutivo}`;

        // 2. Descontar inventario en de_existencia y preparar partidas de venta con su costo
        const detallesVenta = [];
        const detallesMovInv = [];

        for (const item of cotizacion.partidas) {
            const existencia = await tx.de_existencia.findUnique({
                where: {
                    cve_producto_cve_almacen: {
                        cve_producto: item.cve_producto,
                        cve_almacen: ticket.caja.cve_almacen_venta,
                    },
                },
            });

            const stockDisp = existencia ? Number(existencia.stock_actual) : 0;
            const cantDescontar = Number(item.unidades_inventario);
            const costoUnit = existencia ? Number(existencia.costo_promedio) : 0;

            if (!permitir_stock_negativo && stockDisp < cantDescontar) {
                throw new BadRequestError(
                    `Stock insuficiente para "${item.nombre}". Disponible: ${stockDisp}, requerido: ${cantDescontar}.`
                );
            }

            if (existencia) {
                await tx.de_existencia.update({
                    where: { clave: existencia.clave },
                    data: {
                        stock_actual: Number((stockDisp - cantDescontar).toFixed(4)),
                        fecha_ultima_venta: new Date(),
                    },
                });
            } else {
                await tx.de_existencia.create({
                    data: {
                        cve_producto: item.cve_producto,
                        cve_almacen: ticket.caja.cve_almacen_venta,
                        stock_actual: Number((-cantDescontar).toFixed(4)),
                        fecha_ultima_venta: new Date(),
                    },
                });
            }

            detallesVenta.push({
                cve_producto: item.cve_producto,
                codigo_escaneado: item.codigo_escaneado,
                presentacion: item.presentacion,
                factor_conversion: item.factor_conversion,
                cantidad: item.cantidad,
                precio_unitario: item.precio_unitario,
                costo_unitario: costoUnit,
                descuento_linea: item.descuento_linea,
                subtotal: item.subtotal,
                impuesto_iva: item.impuesto_iva,
                impuesto_ieps: item.impuesto_ieps,
                total: item.total,
                cve_promocion: item.cve_promocion,
            });

            detallesMovInv.push({
                cve_producto: item.cve_producto,
                cantidad: cantDescontar,
                costo_unitario: costoUnit,
                subtotal: Number((cantDescontar * costoUnit).toFixed(2)),
            });
        }

        // 3. Crear ma_venta + de_venta + de_venta_pago
        const venta = await tx.ma_venta.create({
            data: {
                folio_venta,
                cve_ticket: ticket.clave,
                cve_sucursal: ticket.cve_sucursal,
                cve_caja: ticket.cve_caja,
                cve_turno: ticket.cve_turno,
                cve_usuario: cveUsuario,
                cve_cliente: ticket.cve_cliente,
                subtotal: cotizacion.resumen.subtotal,
                descuento: cotizacion.resumen.descuento_total,
                impuesto_iva: cotizacion.resumen.impuesto_iva,
                impuesto_ieps: cotizacion.resumen.impuesto_ieps,
                total: totalVenta,
                forma_pago_sat: formaPagoSat,
                metodo_pago_sat: metodoPagoSat,
                monto_pagado: Number(totalRecibidoBruto.toFixed(2)),
                cambio_entregado: Number(totalCambio.toFixed(2)),
                estatus_venta: 'PAGADO',
                partidas: { create: detallesVenta },
                pagos: {
                    create: pagos.map((p) => {
                        const m = Number(p.monto);
                        const rec = p.monto_recibido !== undefined ? Number(p.monto_recibido) : m;
                        return {
                            metodo_pago: p.metodo_pago,
                            forma_pago_sat: FORMA_PAGO_SAT_MAP[p.metodo_pago] || '99',
                            monto: m,
                            monto_recibido: rec,
                            cambio: p.metodo_pago === 'EFECTIVO' ? Number((rec - m).toFixed(2)) : 0,
                            referencia: p.referencia || null,
                            cve_terminal: p.cve_terminal ? parseId(p.cve_terminal, 'cve_terminal') : null,
                            cve_transaccion_terminal: p.cve_transaccion_terminal
                                ? parseId(p.cve_transaccion_terminal, 'cve_transaccion_terminal')
                                : null,
                        };
                    }),
                },
            },
            include: VENTA_INCLUDE,
        });

        // 4. Vincular transacciones de terminal a la venta
        const trxIds = pagos.map((p) => p.cve_transaccion_terminal).filter(Boolean).map((id) => parseInt(id, 10));
        if (trxIds.length > 0) {
            await tx.ma_terminal_transaccion.updateMany({
                where: { clave: { in: trxIds } },
                data: { cve_venta: venta.clave },
            });
        }

        // 5. Registrar movimiento de salida en Kardex
        await tx.ma_movim_inventario.create({
            data: {
                folio: `VTA-${folio_venta}`,
                cve_sucursal: ticket.cve_sucursal,
                cve_almacen: ticket.caja.cve_almacen_venta,
                cve_usuario: cveUsuario,
                tipo_movimiento: 'SALIDA_VENTA',
                referencia: folio_venta,
                observaciones: `Salida automática por venta POS ${folio_venta}`,
                detalles: { create: detallesMovInv },
            },
        });

        // 6. Sellar ticket como COBRADO
        await tx.ma_ticket.update({
            where: { clave: ticket.clave },
            data: {
                subtotal: cotizacion.resumen.subtotal,
                descuento: cotizacion.resumen.descuento_total,
                impuesto_iva: cotizacion.resumen.impuesto_iva,
                impuesto_ieps: cotizacion.resumen.impuesto_ieps,
                total: totalVenta,
                estatus_ticket: 'COBRADO',
            },
        });

        // 7. Acumular totales en turno de caja
        await tx.ma_caja_turno.update({
            where: { clave: ticket.cve_turno },
            data: {
                total_efectivo_ventas: { increment: Number(totalEfectivoNeto.toFixed(2)) },
                total_tarjeta_ventas: { increment: Number(totalTarjeta.toFixed(2)) },
                total_vales_ventas: { increment: Number(totalVales.toFixed(2)) },
                total_transfer_ventas: { increment: Number(totalTransfer.toFixed(2)) },
                total_credito_ventas: { increment: Number(totalCredito.toFixed(2)) },
            },
        });

        // 8. Cargo a cliente si hubo crédito
        if (totalCredito > 0 && ticket.cve_cliente) {
            const saldoAnterior = Number(ticket.cliente.saldo_actual);
            const saldoNuevo = Number((saldoAnterior + totalCredito).toFixed(2));
            await tx.ma_cliente.update({
                where: { clave: ticket.cve_cliente },
                data: { saldo_actual: saldoNuevo },
            });
            await tx.de_cliente_movimiento.create({
                data: {
                    cve_cliente: ticket.cve_cliente,
                    cve_venta: venta.clave,
                    tipo_movimiento: 'CARGO',
                    monto: totalCredito,
                    saldo_anterior: saldoAnterior,
                    saldo_nuevo: saldoNuevo,
                    referencia: `Venta a crédito ${folio_venta}`,
                    cve_usuario: cveUsuario,
                },
            });
        }

        // 9. Encolar para sincronización asíncrona hacia lotmex
        await tx.ma_sync_cola.create({
            data: {
                entidad: 'ma_venta',
                cve_registro: venta.clave,
                folio_referencia: folio_venta,
                operacion: 'INSERT',
                payload: {
                    folio_venta,
                    cve_sucursal: ticket.cve_sucursal,
                    total: totalVenta,
                    pagos: pagos.map((p) => ({ metodo_pago: p.metodo_pago, monto: p.monto })),
                },
            },
        });

        return venta;
    });
};

// --- Consulta de Ventas y Devoluciones ---
exports.getVentas = async (filters = {}) => {
    const page = parseInt(filters.page, 10) || 1;
    const pageSize = parseInt(filters.pageSize, 10) || 20;
    const skip = (page - 1) * pageSize;

    const where = {};
    if (filters.cve_sucursal) where.cve_sucursal = parseId(filters.cve_sucursal, 'cve_sucursal');
    if (filters.cve_turno) where.cve_turno = parseId(filters.cve_turno, 'cve_turno');
    if (filters.estatus_venta) where.estatus_venta = filters.estatus_venta;
    if (filters.folio) where.folio_venta = { contains: filters.folio.trim(), mode: 'insensitive' };

    const [total, ventas] = await prisma.$transaction([
        prisma.ma_venta.count({ where }),
        prisma.ma_venta.findMany({
            where,
            include: VENTA_INCLUDE,
            skip,
            take: pageSize,
            orderBy: { fecha_hora: 'desc' },
        }),
    ]);

    return {
        ventas,
        pagination: { total, totalPages: Math.ceil(total / pageSize), currentPage: page, pageSize },
    };
};

exports.getVentaById = async (cveVenta) => {
    const venta = await prisma.ma_venta.findUnique({
        where: { clave: parseId(cveVenta, 'cveVenta') },
        include: VENTA_INCLUDE,
    });
    if (!venta) throw new NotFoundError(`Venta ${cveVenta} no encontrada.`);
    return venta;
};

exports.crearDevolucion = async (cveVenta, { motivo, metodo_reembolso = 'EFECTIVO', cve_turno = null, partidas = [] }, cveUsuario) => {
    const ventaId = parseId(cveVenta, 'cveVenta');
    const venta = await prisma.ma_venta.findUnique({
        where: { clave: ventaId },
        include: {
            caja: true,
            cliente: true,
            partidas: { include: { producto: { include: { impuesto_1: true, impuesto_2: true } } } },
            devoluciones: { include: { partidas: true } },
        },
    });

    if (!venta) throw new NotFoundError(`Venta ${cveVenta} no encontrada.`);
    if (['CANCELADO', 'DEVUELTO_TOTAL'].includes(venta.estatus_venta)) {
        throw new BadRequestError(`La venta ${venta.folio_venta} ya tiene estatus ${venta.estatus_venta}.`);
    }

    // Calcular cantidades ya devueltas por partida de venta
    const devueltasPrevias = new Map();
    for (const dev of venta.devoluciones) {
        for (const dp of dev.partidas) {
            if (dp.cve_de_venta) {
                devueltasPrevias.set(dp.cve_de_venta, (devueltasPrevias.get(dp.cve_de_venta) || 0) + Number(dp.cantidad));
            }
        }
    }

    // Si no se especifican partidas, devolver todo lo pendiente (devolución total)
    const itemsSolicitados =
        partidas.length > 0
            ? partidas
            : venta.partidas
                  .map((pv) => ({
                      cve_de_venta: pv.clave,
                      cantidad: Number(pv.cantidad) - (devueltasPrevias.get(pv.clave) || 0),
                      reingresa_inventario: true,
                  }))
                  .filter((x) => x.cantidad > 0);

    if (!itemsSolicitados.length) {
        throw new BadRequestError('No hay partidas pendientes por devolver en esta venta.');
    }

    let subDev = 0;
    let ivaDev = 0;
    let iepsDev = 0;
    let totDev = 0;
    const detallesCrear = [];
    const movimientosInventario = [];

    for (const item of itemsSolicitados) {
        const pv = venta.partidas.find((p) => p.clave === parseInt(item.cve_de_venta, 10));
        if (!pv) throw new NotFoundError(`Partida de venta #${item.cve_de_venta} no encontrada.`);

        const yaDevuelto = devueltasPrevias.get(pv.clave) || 0;
        const disponibleDevolver = Number((Number(pv.cantidad) - yaDevuelto).toFixed(4));
        const cantDev = Number(item.cantidad);

        if (cantDev <= 0 || cantDev > disponibleDevolver) {
            throw new BadRequestError(`Cantidad inválida a devolver para producto #${pv.cve_producto}. Máximo: ${disponibleDevolver}.`);
        }

        const ratio = cantDev / Number(pv.cantidad);
        const subtotalLinea = Number((Number(pv.subtotal) * ratio).toFixed(2));
        const ivaLinea = Number((Number(pv.impuesto_iva) * ratio).toFixed(2));
        const iepsLinea = Number((Number(pv.impuesto_ieps) * ratio).toFixed(2));
        const totalLinea = Number((Number(pv.total) * ratio).toFixed(2));

        // Fallback si se necesita consistencia exacta de impuestos
        const desglose = totalLinea > 0
            ? { subtotal: subtotalLinea, impuesto_iva: ivaLinea, impuesto_ieps: iepsLinea, total: totalLinea }
            : desglosarImpuestos({
                  precioPublico: Number(pv.precio_unitario),
                  impuesto1: pv.producto.impuesto_1,
                  impuesto2: pv.producto.impuesto_2,
                  cantidad: cantDev,
              });

        subDev += desglose.subtotal;
        ivaDev += desglose.impuesto_iva;
        iepsDev += desglose.impuesto_ieps;
        totDev += desglose.total;

        const reingresa = item.reingresa_inventario !== false;
        detallesCrear.push({
            cve_de_venta: pv.clave,
            cve_producto: pv.cve_producto,
            cantidad: cantDev,
            precio_unitario: pv.precio_unitario,
            subtotal: desglose.subtotal,
            impuesto_iva: desglose.impuesto_iva,
            impuesto_ieps: desglose.impuesto_ieps,
            total: desglose.total,
            reingresa_inventario: reingresa,
        });

        if (reingresa) {
            movimientosInventario.push({
                cve_producto: pv.cve_producto,
                cantidad: Number((cantDev * Number(pv.factor_conversion || 1)).toFixed(4)),
                costo_unitario: Number(pv.costo_unitario || 0),
            });
        }

        devueltasPrevias.set(pv.clave, yaDevuelto + cantDev);
    }

    const todoDevuelto = venta.partidas.every(
        (pv) => (devueltasPrevias.get(pv.clave) || 0) >= Number(pv.cantidad) - 0.0001
    );
    const nuevoEstatusVenta = todoDevuelto ? 'DEVUELTO_TOTAL' : 'DEVUELTO_PARCIAL';

    return prisma.$transaction(async (tx) => {
        const folio_devolucion = `DEV-${venta.folio_venta}-${Date.now().toString().slice(-4)}`;

        const devolucion = await tx.ma_devolucion.create({
            data: {
                folio_devolucion,
                cve_venta: venta.clave,
                cve_sucursal: venta.cve_sucursal,
                cve_turno: cve_turno ? parseId(cve_turno, 'cve_turno') : venta.cve_turno,
                cve_usuario: cveUsuario,
                tipo_devolucion: todoDevuelto ? 'TOTAL' : 'PARCIAL',
                motivo,
                subtotal: Number(subDev.toFixed(2)),
                impuesto_iva: Number(ivaDev.toFixed(2)),
                impuesto_ieps: Number(iepsDev.toFixed(2)),
                total: Number(totDev.toFixed(2)),
                metodo_reembolso,
                partidas: { create: detallesCrear },
            },
            include: { partidas: { include: { producto: true } } },
        });

        // Reingresar stock al almacén de la caja
        if (movimientosInventario.length > 0) {
            for (const mi of movimientosInventario) {
                await tx.de_existencia.upsert({
                    where: {
                        cve_producto_cve_almacen: {
                            cve_producto: mi.cve_producto,
                            cve_almacen: venta.caja.cve_almacen_venta,
                        },
                    },
                    update: { stock_actual: { increment: mi.cantidad } },
                    create: {
                        cve_producto: mi.cve_producto,
                        cve_almacen: venta.caja.cve_almacen_venta,
                        stock_actual: mi.cantidad,
                        costo_promedio: mi.costo_unitario,
                    },
                });
            }

            await tx.ma_movim_inventario.create({
                data: {
                    folio: folio_devolucion,
                    cve_sucursal: venta.cve_sucursal,
                    cve_almacen: venta.caja.cve_almacen_venta,
                    cve_usuario: cveUsuario,
                    tipo_movimiento: 'DEVOLUCION',
                    referencia: venta.folio_venta,
                    observaciones: `Reingreso por devolución ${folio_devolucion}: ${motivo}`,
                    detalles: {
                        create: movimientosInventario.map((m) => ({
                            cve_producto: m.cve_producto,
                            cantidad: m.cantidad,
                            costo_unitario: m.costo_unitario,
                            subtotal: Number((m.cantidad * m.costo_unitario).toFixed(2)),
                        })),
                    },
                },
            });
        }

        await tx.ma_venta.update({
            where: { clave: venta.clave },
            data: { estatus_venta: nuevoEstatusVenta },
        });

        const turnoImpactado = cve_turno ? parseId(cve_turno, 'cve_turno') : venta.cve_turno;
        if (metodo_reembolso === 'EFECTIVO' && turnoImpactado) {
            const turnoObj = await tx.ma_caja_turno.findUnique({ where: { clave: turnoImpactado } });
            if (turnoObj && turnoObj.estatus === 'ABIERTO') {
                await tx.ma_caja_turno.update({
                    where: { clave: turnoImpactado },
                    data: { total_devoluciones: { increment: Number(totDev.toFixed(2)) } },
                });
            }
        }

        if (metodo_reembolso === 'CREDITO_CLIENTE' && venta.cve_cliente && venta.cliente) {
            const saldoAnt = Number(venta.cliente.saldo_actual);
            const abono = Math.min(saldoAnt, Number(totDev.toFixed(2)));
            const saldoNuevo = Number((saldoAnt - abono).toFixed(2));
            if (abono > 0) {
                await tx.ma_cliente.update({
                    where: { clave: venta.cve_cliente },
                    data: { saldo_actual: saldoNuevo },
                });
                await tx.de_cliente_movimiento.create({
                    data: {
                        cve_cliente: venta.cve_cliente,
                        cve_venta: venta.clave,
                        tipo_movimiento: 'NOTA_CREDITO',
                        monto: abono,
                        saldo_anterior: saldoAnt,
                        saldo_nuevo: saldoNuevo,
                        referencia: folio_devolucion,
                        cve_usuario: cveUsuario,
                    },
                });
            }
        }

        await tx.ma_sync_cola.create({
            data: {
                entidad: 'ma_devolucion',
                cve_registro: devolucion.clave,
                folio_referencia: folio_devolucion,
                operacion: 'INSERT',
                payload: { folio_devolucion, folio_venta: venta.folio_venta, total: devolucion.total },
            },
        });

        return devolucion;
    });
};
