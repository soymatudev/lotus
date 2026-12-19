const { prisma } = require('../../shared/config/prismaClient');
const { BadRequestError, NotFoundError } = require('../../shared/utils/CustomError');
const { desglosarImpuestos } = require('../../shared/utils/taxHelper');
const productosService = require('../productos/productos.service');

const findBestPriceRow = ({ precios, cantidadEnUnidades, cveSucursal, cveListaCliente }) => {
    const activos = (precios || []).filter((p) => p.status);
    if (activos.length === 0) return null;

    // Filtrar por sucursal (preferir sucursal específica si existe, si no global null)
    const sucursalId = cveSucursal ? parseInt(cveSucursal, 10) : null;
    const candidatosSucursal = activos.filter((p) => p.cve_sucursal === sucursalId);
    const pool = candidatosSucursal.length > 0 ? candidatosSucursal : activos.filter((p) => p.cve_sucursal === null);
    const basePool = pool.length > 0 ? pool : activos;

    // Si hay lista explícita del cliente o ticket, filtrar primero a esa lista si cumple cantidad_minima
    let candidatos = basePool.filter((p) => Number(p.cantidad_minima) <= cantidadEnUnidades);
    if (candidatos.length === 0) {
        candidatos = basePool;
    }

    if (cveListaCliente) {
        const deLista = candidatos.filter((p) => p.cve_lista_precio === parseInt(cveListaCliente, 10));
        if (deLista.length > 0) {
            candidatos = deLista;
        }
    }

    // Elegir el precio público más favorable para el cliente que cumpla la escala de cantidad
    candidatos.sort((a, b) => Number(a.precio_publico) - Number(b.precio_publico));
    return candidatos[0];
};

const getActivePromotions = async (cveSucursal = null) => {
    const now = new Date();
    const sucId = cveSucursal ? parseInt(cveSucursal, 10) : null;
    return prisma.ma_promocion.findMany({
        where: {
            status: true,
            fecha_inicio: { lte: now },
            fecha_fin: { gte: now },
            OR: sucId ? [{ cve_sucursal: sucId }, { cve_sucursal: null }] : [{ cve_sucursal: null }],
        },
        include: { detalles: true },
        orderBy: { clave: 'asc' },
    });
};

const promoAppliesToProduct = (promo, producto) => {
    const detalles = promo.detalles || [];
    if (detalles.length === 0) return false;

    const excluido = detalles.some(
        (d) =>
            d.rol === 'EXCLUIDO' &&
            (d.cve_producto === producto.clave ||
                d.cve_departamento === producto.cve_departamento ||
                d.cve_familia === producto.cve_familia)
    );
    if (excluido) return false;

    return detalles.some(
        (d) =>
            d.rol !== 'EXCLUIDO' &&
            (d.cve_producto === producto.clave ||
                (d.cve_departamento && d.cve_departamento === producto.cve_departamento) ||
                (d.cve_familia && d.cve_familia === producto.cve_familia))
    );
};

exports.resolverItem = async ({
    codigo = null,
    cve_producto = null,
    cantidad = 1,
    cve_sucursal = null,
    cve_almacen = null,
    cve_cliente = null,
    cve_lista_precio = null,
    promocionesActivas = null,
}) => {
    let resolved;
    let cantidadSolicitada = Number(cantidad);

    if (codigo) {
        resolved = await productosService.findByBarcode(codigo, cve_almacen);
        if (resolved.es_bascula && (cantidad === undefined || cantidad === null || cantidad === 1)) {
            cantidadSolicitada = resolved.cantidad_sugerida;
        }
    } else if (cve_producto) {
        const producto = await productosService.getById(cve_producto);
        resolved = {
            producto,
            codigo_escaneado: producto.codigo_interno,
            presentacion: producto.es_pesable ? 'GRANEL' : 'PIEZA',
            factor_cantidad: 1,
            cantidad_sugerida: cantidadSolicitada,
            es_bascula: producto.es_pesable,
        };
    } else {
        throw new BadRequestError('Debe proporcionar codigo o cve_producto.');
    }

    const producto = resolved.producto;
    if (!producto.es_pesable && cantidadSolicitada <= 0) {
        throw new BadRequestError('La cantidad debe ser mayor a cero.');
    }

    let listaCliente = cve_lista_precio;
    if (!listaCliente && cve_cliente) {
        const cliente = await prisma.ma_cliente.findUnique({ where: { clave: parseInt(cve_cliente, 10) } });
        if (cliente?.cve_lista_precio) listaCliente = cliente.cve_lista_precio;
    }

    const factor = Number(resolved.factor_cantidad) || 1;
    const unidadesEquivalentes = Number((cantidadSolicitada * factor).toFixed(4));

    const priceRow = findBestPriceRow({
        precios: producto.precios,
        cantidadEnUnidades: unidadesEquivalentes,
        cveSucursal: cve_sucursal,
        cveListaCliente: listaCliente,
    });

    if (!priceRow) {
        throw new NotFoundError(`El producto ${producto.nombre} no tiene precio configurado.`);
    }

    // El precio en de_producto_precio está expresado por unidad de venta (ej. pieza o kg)
    const precioUnitarioLista = Number(priceRow.precio_publico);
    const precioPresentacionBruto = Number((precioUnitarioLista * factor).toFixed(2));

    // Evaluar promociones a nivel partida (PORCENTAJE, MONTO_FIJO, PRECIO_ESPECIAL, NXM)
    const promos = promocionesActivas || (await getActivePromotions(cve_sucursal));
    const esMayoreo = Number(priceRow.cantidad_minima) > 1;
    let descuentoLinea = 0;
    let promoAplicada = null;

    if (producto.permite_descuento) {
        for (const promo of promos) {
            if (esMayoreo && !promo.aplica_en_mayoreo) continue;
            if (!['PORCENTAJE', 'MONTO_FIJO', 'PRECIO_ESPECIAL', 'NXM'].includes(promo.tipo_promocion)) continue;
            if (!promoAppliesToProduct(promo, producto)) continue;

            let dscPromo = 0;
            if (promo.tipo_promocion === 'PORCENTAJE') {
                dscPromo = Number((precioPresentacionBruto * cantidadSolicitada * (Number(promo.valor) / 100)).toFixed(2));
            } else if (promo.tipo_promocion === 'MONTO_FIJO') {
                dscPromo = Number((Number(promo.valor) * cantidadSolicitada).toFixed(2));
            } else if (promo.tipo_promocion === 'PRECIO_ESPECIAL') {
                const det = promo.detalles.find((d) => d.cve_producto === producto.clave) || promo.detalles[0];
                const especial = Number(det?.precio_especial ?? promo.valor);
                if (especial < precioUnitarioLista) {
                    dscPromo = Number(((precioUnitarioLista - especial) * unidadesEquivalentes).toFixed(2));
                }
            } else if (promo.tipo_promocion === 'NXM') {
                const det = promo.detalles[0];
                const reqCant = Number(det?.cantidad_requerida || 0);
                const bonif = Number(det?.cantidad_bonificada || 0);
                const grupo = reqCant + bonif;
                if (grupo > 0 && unidadesEquivalentes >= grupo && bonif > 0) {
                    const veces = Math.floor(unidadesEquivalentes / grupo);
                    dscPromo = Number((veces * bonif * precioUnitarioLista).toFixed(2));
                }
            }

            if (dscPromo > descuentoLinea) {
                descuentoLinea = dscPromo;
                promoAplicada = promo;
            }
        }
    }

    const totalBruto = Number((precioPresentacionBruto * cantidadSolicitada).toFixed(2));
    const totalNetoLinea = Math.max(0, Number((totalBruto - descuentoLinea).toFixed(2)));
    const precioEfectivoPresentacion = cantidadSolicitada > 0 ? totalNetoLinea / cantidadSolicitada : 0;

    const impuestos = desglosarImpuestos({
        precioPublico: precioEfectivoPresentacion,
        impuesto1: producto.impuesto_1,
        impuesto2: producto.impuesto_2,
        cantidad: cantidadSolicitada,
    });

    return {
        cve_producto: producto.clave,
        codigo_interno: producto.codigo_interno,
        nombre: producto.nombre,
        codigo_escaneado: resolved.codigo_escaneado,
        presentacion: resolved.presentacion,
        factor_conversion: factor,
        cantidad: cantidadSolicitada,
        unidades_inventario: unidadesEquivalentes,
        es_bascula: resolved.es_bascula,
        cve_lista_precio: priceRow.cve_lista_precio,
        lista_precio_nombre: priceRow.lista_precio?.nombre || null,
        precio_unitario: precioPresentacionBruto,
        descuento_linea: descuentoLinea,
        cve_promocion: promoAplicada?.clave || null,
        promocion_nombre: promoAplicada?.nombre || null,
        subtotal: impuestos.subtotal,
        impuesto_iva: impuestos.impuesto_iva,
        impuesto_ieps: impuestos.impuesto_ieps,
        total: impuestos.total,
    };
};

exports.cotizarCarrito = async ({
    items = [],
    cve_sucursal = null,
    cve_almacen = null,
    cve_cliente = null,
    cve_lista_precio = null,
    descuento_global_pct = 0,
}) => {
    const promos = await getActivePromotions(cve_sucursal);
    const partidas = [];

    for (const item of items) {
        const resItem = await exports.resolverItem({
            codigo: item.codigo,
            cve_producto: item.cve_producto,
            cantidad: item.cantidad,
            cve_sucursal,
            cve_almacen,
            cve_cliente,
            cve_lista_precio,
            promocionesActivas: promos,
        });
        partidas.push(resItem);
    }

    let subtotal = 0;
    let descuentoPartidas = 0;
    let impuestoIva = 0;
    let impuestoIeps = 0;
    let totalAntesTicketPromo = 0;

    for (const p of partidas) {
        subtotal += p.subtotal;
        descuentoPartidas += p.descuento_linea;
        impuestoIva += p.impuesto_iva;
        impuestoIeps += p.impuesto_ieps;
        totalAntesTicketPromo += p.total;
    }

    // Evaluar promociones a nivel total de ticket (tipo DESCUENTO_TICKET como DSC123)
    let descuentoTicketPromo = 0;
    let promoTicketAplicada = null;
    for (const promo of promos) {
        if (promo.tipo_promocion !== 'DESCUENTO_TICKET') continue;
        if (totalAntesTicketPromo >= Number(promo.monto_minimo)) {
            const pct = Number(promo.valor) / 100;
            const dsc = Number((totalAntesTicketPromo * pct).toFixed(2));
            if (dsc > descuentoTicketPromo) {
                descuentoTicketPromo = dsc;
                promoTicketAplicada = promo;
            }
        }
    }

    const dscGlobalManual = descuento_global_pct > 0
        ? Number((totalAntesTicketPromo * (Number(descuento_global_pct) / 100)).toFixed(2))
        : 0;

    const descuentoExtra = Math.max(descuentoTicketPromo, dscGlobalManual);
    const totalFinal = Math.max(0, Number((totalAntesTicketPromo - descuentoExtra).toFixed(2)));

    return {
        partidas,
        resumen: {
            subtotal: Number(subtotal.toFixed(2)),
            descuento_partidas: Number(descuentoPartidas.toFixed(2)),
            descuento_ticket: Number(descuentoExtra.toFixed(2)),
            descuento_total: Number((descuentoPartidas + descuentoExtra).toFixed(2)),
            promocion_ticket: promoTicketAplicada ? { clave: promoTicketAplicada.clave, nombre: promoTicketAplicada.nombre } : null,
            impuesto_iva: Number(impuestoIva.toFixed(2)),
            impuesto_ieps: Number(impuestoIeps.toFixed(2)),
            total: totalFinal,
        },
    };
};
