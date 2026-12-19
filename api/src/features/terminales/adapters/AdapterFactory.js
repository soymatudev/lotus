const ManualExternalAdapter = require('./ManualExternalAdapter');
const MercadoPagoPointAdapter = require('./MercadoPagoPointAdapter');
const { BadRequestError } = require('../../../shared/utils/CustomError');

/**
 * Fábrica agnóstica de adaptadores de terminal.
 * Si una terminal está configurada en modo MANUAL (sin integración directa), usa ManualExternalAdapter
 * independientemente de su proveedor comercial (Clip, NetPay, BBVA, Santander, etc.).
 */
exports.getTerminalAdapter = (terminal) => {
    const codigoProveedor = terminal?.proveedor?.codigo || 'MANUAL_EXTERNA';
    const modo = terminal?.modo_integracion || 'MANUAL';

    if (modo === 'MANUAL' || codigoProveedor === 'MANUAL_EXTERNA') {
        return new ManualExternalAdapter(terminal);
    }

    if (codigoProveedor === 'MERCADO_PAGO_POINT') {
        return new MercadoPagoPointAdapter(terminal);
    }

    // Punto de extensión preparado para futuros drivers directos (CLIP, NETPAY, BBVA_LDI, SANTANDER_MIT, STRIPE_TERMINAL)
    throw new BadRequestError(
        `El adaptador directo para ${codigoProveedor} (${modo}) aún no está habilitado. Configura la terminal en modo MANUAL o usa MERCADO_PAGO_POINT.`
    );
};
