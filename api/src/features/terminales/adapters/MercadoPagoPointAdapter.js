const BaseTerminalAdapter = require('./BaseTerminalAdapter');
const Logger = require('../../../shared/utils/Logger');

const MP_BASE_URL = 'https://api.mercadopago.com';

/**
 * Adaptador para Mercado Pago Point (API Point Integration + modo Sandbox/Simulación).
 */
class MercadoPagoPointAdapter extends BaseTerminalAdapter {
    getCredentials() {
        const cfg = this.terminal.config_credenciales || {};
        const accessToken = cfg.access_token || process.env.MERCADOPAGO_ACCESS_TOKEN || null;
        const deviceId = this.terminal.device_id || cfg.device_id || null;
        const sandbox = cfg.sandbox === true || !accessToken;
        return { accessToken, deviceId, sandbox };
    }

    async mpRequest(path, { method = 'GET', body = null, accessToken }) {
        const res = await fetch(`${MP_BASE_URL}${path}`, {
            method,
            headers: {
                Authorization: `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            },
            ...(body ? { body: JSON.stringify(body) } : {}),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
            const msg = data.message || data.error || `Error HTTP ${res.status} de Mercado Pago`;
            throw new Error(msg);
        }
        return data;
    }

    async probarConexion() {
        const { accessToken, deviceId, sandbox } = this.getCredentials();
        if (sandbox) {
            return {
                conectado: true,
                modo: 'SANDBOX_SIMULADO',
                device_id: deviceId,
                mensaje: 'Mercado Pago Point en modo Sandbox/Simulación (sin token productivo configurado).',
            };
        }

        const devicesRes = await this.mpRequest('/point/integration-api/devices', { accessToken });
        const found = (devicesRes.devices || []).find((d) => d.id === deviceId);
        return {
            conectado: Boolean(found || !deviceId),
            modo: 'API_CLOUD',
            device_id: deviceId,
            dispositivo_encontrado: found || null,
            mensaje: found
                ? `Dispositivo Point ${deviceId} conectado en modo ${found.operating_mode || 'PDV'}.`
                : 'Token válido, pero el device_id no aparece en la lista de dispositivos Point.',
        };
    }

    async iniciarCobro({ uuidOperacion, monto, folioReferencia = null, msi = 0 }) {
        const { accessToken, deviceId, sandbox } = this.getCredentials();

        if (sandbox) {
            const fakeIntentId = `MP-SBX-${uuidOperacion.slice(0, 12).toUpperCase()}`;
            return {
                estatus: 'PROCESANDO',
                referencia_externa: fakeIntentId,
                respuesta_cruda: {
                    sandbox: true,
                    payment_intent_id: fakeIntentId,
                    device_id: deviceId,
                    mensaje: 'Intento enviado a Point Sandbox. Confirma o consulta para simular aprobación.',
                },
            };
        }

        if (!deviceId) {
            throw new Error('La terminal Mercado Pago Point no tiene device_id configurado.');
        }

        // Point Integration API espera el monto en centavos (entero)
        const amountCents = Math.round(Number(monto) * 100);
        const payload = {
            amount: amountCents,
            description: folioReferencia ? `Venta Lotus ${folioReferencia}` : `Cobro POS ${uuidOperacion.slice(0, 8)}`,
            additional_info: {
                external_reference: uuidOperacion,
                print_on_terminal: true,
            },
        };

        if (Number(msi) > 0) {
            payload.payment = {
                type: 'credit_card',
                installments: Number(msi),
                installments_cost: 'seller',
            };
        }

        const data = await this.mpRequest(`/point/integration-api/devices/${encodeURIComponent(deviceId)}/payment-intents`, {
            method: 'POST',
            body: payload,
            accessToken,
        });

        return {
            estatus: 'PROCESANDO',
            referencia_externa: data.id,
            respuesta_cruda: data,
        };
    }

    async confirmarCobro(transaccion, datosConfirmacion = {}) {
        const { sandbox } = this.getCredentials();
        if (!sandbox) {
            return this.consultarEstado(transaccion);
        }

        const aprobado = datosConfirmacion.aprobado !== false;
        const estatus = aprobado ? 'APROBADA' : 'RECHAZADA';
        const autorizacion = aprobado ? datosConfirmacion.codigo_autorizacion || `MP${Date.now().toString().slice(-6)}` : null;

        return {
            estatus,
            codigo_autorizacion: autorizacion,
            referencia_externa: transaccion.referencia_externa,
            ultimos_4_digitos: datosConfirmacion.ultimos_4_digitos || '4242',
            marca_tarjeta: datosConfirmacion.marca_tarjeta || 'VISA',
            tipo_tarjeta: datosConfirmacion.tipo_tarjeta || 'DEBITO',
            msi: Number(datosConfirmacion.msi || transaccion.msi || 0),
            voucher_texto: this.buildVoucherTexto({
                titulo: 'MERCADO PAGO POINT (SANDBOX)',
                estatus,
                monto: transaccion.monto,
                autorizacion,
                referencia: transaccion.referencia_externa,
                ultimos4: datosConfirmacion.ultimos_4_digitos || '4242',
                marcaTarjeta: datosConfirmacion.marca_tarjeta || 'VISA',
                tipoTarjeta: datosConfirmacion.tipo_tarjeta || 'DEBITO',
            }),
            respuesta_cruda: { sandbox: true, confirmado_manual: true, ...datosConfirmacion },
        };
    }

    async consultarEstado(transaccion) {
        const { accessToken, sandbox } = this.getCredentials();
        if (sandbox) {
            return {
                estatus: transaccion.estatus,
                referencia_externa: transaccion.referencia_externa,
                codigo_autorizacion: transaccion.codigo_autorizacion,
            };
        }

        if (!transaccion.referencia_externa) {
            return { estatus: transaccion.estatus };
        }

        const intent = await this.mpRequest(
            `/point/integration-api/payment-intents/${encodeURIComponent(transaccion.referencia_externa)}`,
            { accessToken }
        );

        const state = (intent.state || '').toUpperCase();
        let estatus = 'PROCESANDO';
        if (state === 'FINISHED') estatus = 'APROBADA';
        else if (state === 'CANCELED' || state === 'ABANDONED') estatus = 'CANCELADA';
        else if (state === 'ERROR') estatus = 'ERROR';

        let paymentDetails = null;
        const paymentId = intent.payment?.id;
        if (estatus === 'APROBADA' && paymentId) {
            try {
                paymentDetails = await this.mpRequest(`/v1/payments/${paymentId}`, { accessToken });
                if (paymentDetails.status === 'rejected') estatus = 'RECHAZADA';
            } catch (err) {
                Logger.warn(`No se pudo consultar detalle del pago MP ${paymentId}: ${err.message}`);
            }
        }

        const ultimos4 = paymentDetails?.card?.last_four_digits || transaccion.ultimos_4_digitos;
        const marca = paymentDetails?.payment_method_id?.toUpperCase() || transaccion.marca_tarjeta;
        const tipo = paymentDetails?.payment_type_id === 'credit_card' ? 'CREDITO' : paymentDetails?.payment_type_id === 'debit_card' ? 'DEBITO' : transaccion.tipo_tarjeta;
        const autorizacion = paymentDetails?.authorization_code || (paymentId ? String(paymentId) : transaccion.codigo_autorizacion);

        const voucher_texto =
            estatus === 'APROBADA' || estatus === 'RECHAZADA'
                ? this.buildVoucherTexto({
                      titulo: 'MERCADO PAGO POINT',
                      estatus,
                      monto: transaccion.monto,
                      autorizacion,
                      referencia: paymentId ? String(paymentId) : transaccion.referencia_externa,
                      ultimos4,
                      marcaTarjeta: marca,
                      tipoTarjeta: tipo,
                      msi: paymentDetails?.installments > 1 ? paymentDetails.installments : transaccion.msi,
                  })
                : transaccion.voucher_texto;

        return {
            estatus,
            codigo_autorizacion: autorizacion,
            referencia_externa: transaccion.referencia_externa,
            ultimos_4_digitos: ultimos4,
            marca_tarjeta: marca,
            tipo_tarjeta: tipo,
            voucher_texto,
            respuesta_cruda: { intent, paymentDetails },
        };
    }

    async cancelarIntento(transaccion) {
        const { accessToken, deviceId, sandbox } = this.getCredentials();
        if (!sandbox && transaccion.referencia_externa && deviceId) {
            await this.mpRequest(
                `/point/integration-api/devices/${encodeURIComponent(deviceId)}/payment-intents/${encodeURIComponent(transaccion.referencia_externa)}`,
                { method: 'DELETE', accessToken }
            );
        }
        return {
            estatus: 'CANCELADA',
            respuesta_cruda: { cancelado: true, referencia: transaccion.referencia_externa },
        };
    }

    async devolverPago(transaccion, { monto, motivo }) {
        const { accessToken, sandbox } = this.getCredentials();
        const paymentId = transaccion.respuesta_cruda?.paymentDetails?.id || transaccion.respuesta_cruda?.intent?.payment?.id;

        if (!sandbox && paymentId) {
            const refundBody = monto ? { amount: Number(monto) } : {};
            const refundRes = await this.mpRequest(`/v1/payments/${paymentId}/refunds`, {
                method: 'POST',
                body: refundBody,
                accessToken,
            });
            return {
                estatus: 'APROBADA',
                referencia_externa: String(refundRes.id || paymentId),
                voucher_texto: this.buildVoucherTexto({
                    titulo: 'REEMBOLSO MERCADO PAGO',
                    estatus: 'APROBADA',
                    monto: monto ?? transaccion.monto,
                    referencia: String(refundRes.id || paymentId),
                }),
                respuesta_cruda: refundRes,
            };
        }

        return {
            estatus: 'APROBADA',
            referencia_externa: `MP-REF-${Date.now().toString().slice(-6)}`,
            voucher_texto: this.buildVoucherTexto({
                titulo: 'REEMBOLSO MERCADO PAGO (SANDBOX)',
                estatus: 'APROBADA',
                monto: monto ?? transaccion.monto,
                referencia: transaccion.referencia_externa,
            }),
            respuesta_cruda: { sandbox: true, tipo: 'DEVOLUCION', motivo },
        };
    }
}

module.exports = MercadoPagoPointAdapter;
