/**
 * Clase base / interfaz para adaptadores de terminales de pago.
 * Todo nuevo proveedor (Clip, NetPay, BBVA LDI, Santander MIT, Stripe) debe extender esta clase.
 */
class BaseTerminalAdapter {
    constructor(terminal) {
        this.terminal = terminal;
    }

    buildVoucherTexto({
        titulo = 'COMPROBANTE DE PAGO',
        estatus,
        monto,
        propina = 0,
        cashback = 0,
        autorizacion,
        referencia,
        ultimos4,
        marcaTarjeta,
        tipoTarjeta,
        msi = 0,
        fecha = new Date(),
    }) {
        const lines = [
            '================================',
            `       ${titulo}`,
            `Terminal: ${this.terminal.nombre}`,
            `Proveedor: ${this.terminal.proveedor?.nombre || this.terminal.modo_integracion}`,
            `Fecha: ${new Date(fecha).toLocaleString('es-MX')}`,
            '--------------------------------',
            `Estatus: ${estatus}`,
            `Monto: $${Number(monto).toFixed(2)} MXN`,
        ];
        if (Number(propina) > 0) lines.push(`Propina: $${Number(propina).toFixed(2)} MXN`);
        if (Number(cashback) > 0) lines.push(`Retiro Cashback: $${Number(cashback).toFixed(2)} MXN`);
        if (tipoTarjeta || marcaTarjeta) lines.push(`Tarjeta: ${marcaTarjeta || ''} ${tipoTarjeta || ''}`.trim());
        if (ultimos4) lines.push(`Terminacion: **** ${ultimos4}`);
        if (Number(msi) > 0) lines.push(`Plan: ${msi} Meses Sin Intereses`);
        if (autorizacion) lines.push(`Autorizacion: ${autorizacion}`);
        if (referencia) lines.push(`Referencia: ${referencia}`);
        lines.push('================================');
        return lines.join('\n');
    }

    async probarConexion() {
        throw new Error('Método probarConexion() no implementado.');
    }

    async iniciarCobro() {
        throw new Error('Método iniciarCobro() no implementado.');
    }

    async confirmarCobro() {
        throw new Error('Método confirmarCobro() no implementado.');
    }

    async consultarEstado() {
        throw new Error('Método consultarEstado() no implementado.');
    }

    async cancelarIntento() {
        throw new Error('Método cancelarIntento() no implementado.');
    }

    async devolverPago() {
        throw new Error('Método devolverPago() no implementado.');
    }
}

module.exports = BaseTerminalAdapter;
