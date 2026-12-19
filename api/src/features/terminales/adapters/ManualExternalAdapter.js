const BaseTerminalAdapter = require('./BaseTerminalAdapter');

/**
 * Adaptador para cualquier terminal bancaria externa / manual (sin integración API directa).
 * Permite cobrar en terminales físicas independientes registrando autorización y últimos 4 dígitos.
 */
class ManualExternalAdapter extends BaseTerminalAdapter {
    async probarConexion() {
        return {
            conectado: true,
            modo: 'MANUAL',
            mensaje: `Terminal manual "${this.terminal.nombre}" lista para registro en caja.`,
        };
    }

    async iniciarCobro({ uuidOperacion, monto, propina = 0, cashback = 0, datosManual = null }) {
        // Si el cajero ya capturó la autorización desde el modal de cobro, aprobar de inmediato
        if (datosManual?.aprobado_directo || datosManual?.codigo_autorizacion) {
            return this.confirmarCobro(
                { uuid_operacion: uuidOperacion, monto, propina, cashback },
                datosManual
            );
        }

        return {
            estatus: 'PENDIENTE',
            referencia_externa: `MAN-${uuidOperacion.slice(0, 8).toUpperCase()}`,
            respuesta_cruda: { modo: 'MANUAL', mensaje: 'Esperando confirmación del cajero tras cobrar en terminal externa.' },
        };
    }

    async confirmarCobro(transaccion, datosConfirmacion = {}) {
        const aprobado = datosConfirmacion.aprobado !== false;
        const estatus = aprobado ? 'APROBADA' : 'RECHAZADA';
        const autorizacion = datosConfirmacion.codigo_autorizacion || (aprobado ? `MAN${Date.now().toString().slice(-6)}` : null);
        const referencia = datosConfirmacion.referencia_externa || transaccion.referencia_externa || `MAN-${transaccion.uuid_operacion.slice(0, 8).toUpperCase()}`;

        const voucher_texto = this.buildVoucherTexto({
            titulo: 'VOUCHER TERMINAL EXTERNA',
            estatus,
            monto: transaccion.monto,
            propina: transaccion.propina,
            cashback: transaccion.cashback,
            autorizacion,
            referencia,
            ultimos4: datosConfirmacion.ultimos_4_digitos,
            marcaTarjeta: datosConfirmacion.marca_tarjeta,
            tipoTarjeta: datosConfirmacion.tipo_tarjeta,
            msi: datosConfirmacion.msi || 0,
        });

        return {
            estatus,
            codigo_autorizacion: autorizacion,
            referencia_externa: referencia,
            ultimos_4_digitos: datosConfirmacion.ultimos_4_digitos || null,
            marca_tarjeta: datosConfirmacion.marca_tarjeta || null,
            tipo_tarjeta: datosConfirmacion.tipo_tarjeta || null,
            msi: Number(datosConfirmacion.msi || 0),
            voucher_texto,
            respuesta_cruda: {
                modo: 'MANUAL',
                confirmado_en: new Date().toISOString(),
                ...datosConfirmacion,
            },
        };
    }

    async consultarEstado(transaccion) {
        return {
            estatus: transaccion.estatus,
            referencia_externa: transaccion.referencia_externa,
            codigo_autorizacion: transaccion.codigo_autorizacion,
        };
    }

    async cancelarIntento(transaccion) {
        return {
            estatus: 'CANCELADA',
            respuesta_cruda: { modo: 'MANUAL', motivo: 'Intento cancelado en caja', uuid: transaccion.uuid_operacion },
        };
    }

    async devolverPago(transaccion, { monto, motivo }) {
        return {
            estatus: 'APROBADA',
            referencia_externa: `DEV-${transaccion.referencia_externa || transaccion.uuid_operacion.slice(0, 8)}`,
            voucher_texto: this.buildVoucherTexto({
                titulo: 'DEVOLUCION TERMINAL EXTERNA',
                estatus: 'APROBADA',
                monto: monto ?? transaccion.monto,
                referencia: transaccion.referencia_externa,
                ultimos4: transaccion.ultimos_4_digitos,
                marcaTarjeta: transaccion.marca_tarjeta,
                tipoTarjeta: transaccion.tipo_tarjeta,
            }),
            respuesta_cruda: { modo: 'MANUAL', tipo: 'DEVOLUCION', motivo },
        };
    }
}

module.exports = ManualExternalAdapter;
