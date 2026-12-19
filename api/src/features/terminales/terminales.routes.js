const express = require('express');
const router = express.Router();
const { z } = require('zod');

const ctrl = require('./terminales.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const terminalSchema = z.object({
    cve_sucursal: z.coerce.number().int().positive(),
    cve_proveedor: z.coerce.number().int().positive(),
    codigo: z.string().min(1).max(20),
    nombre: z.string().min(1).max(80),
    modo_integracion: z.enum(['MANUAL', 'API_CLOUD', 'LOCAL_BRIDGE']).optional().default('MANUAL'),
    device_id: z.string().max(100).optional().nullable(),
    ip_puerto: z.string().max(80).optional().nullable(),
    timeout_seg: z.coerce.number().int().min(5).max(300).optional().default(60),
    config_credenciales: z.any().optional().nullable(),
    permite_cashback: z.boolean().optional().default(false),
    permite_msi: z.boolean().optional().default(false),
    es_default: z.boolean().optional().default(false),
    activo: z.boolean().optional(),
});

const cobrarSchema = z.object({
    cve_terminal: z.coerce.number().int().positive(),
    cve_ticket: z.coerce.number().int().positive().optional().nullable(),
    monto: z.coerce.number().positive(),
    propina: z.coerce.number().min(0).optional().default(0),
    cashback: z.coerce.number().min(0).optional().default(0),
    msi: z.coerce.number().int().min(0).optional().default(0),
    datos_manual: z
        .object({
            aprobado_directo: z.boolean().optional(),
            aprobado: z.boolean().optional(),
            codigo_autorizacion: z.string().max(50).optional().nullable(),
            referencia_externa: z.string().max(120).optional().nullable(),
            ultimos_4_digitos: z.string().max(4).optional().nullable(),
            marca_tarjeta: z.string().max(30).optional().nullable(),
            tipo_tarjeta: z.enum(['DEBITO', 'CREDITO']).optional().nullable(),
            msi: z.coerce.number().int().min(0).optional(),
        })
        .optional()
        .nullable(),
});

const canRead = requirePermission(['/configuracion/terminales', '/ventas/pos', '/ventas/caja'], 'puede_leer');
const canOperate = requirePermission(['/ventas/pos', '/ventas/caja', '/configuracion/terminales'], 'puede_escribir');
const canAdmin = requirePermission('/configuracion/terminales', 'puede_escribir');
const canDelete = requirePermission('/configuracion/terminales', 'puede_eliminar');

// Webhook público de Mercado Pago Point
router.post('/webhook/mercadopago', ctrl.webhookMercadoPago);

router.get('/proveedores', authMiddleware, canRead, ctrl.getProveedores);
router.get('/transacciones', authMiddleware, canRead, ctrl.getTransacciones);
router.get('/transacciones/:uuid/estado', authMiddleware, canRead, ctrl.consultarEstado);
router.post('/cobrar', authMiddleware, canOperate, validate(cobrarSchema), ctrl.iniciarCobro);
router.post('/transacciones/:uuid/confirmar', authMiddleware, canOperate, ctrl.confirmarCobro);
router.post('/transacciones/:uuid/cancelar', authMiddleware, canOperate, ctrl.cancelarIntento);
router.post('/transacciones/:uuid/devolver', authMiddleware, canOperate, ctrl.devolverTransaccion);

router.get('/', authMiddleware, canRead, ctrl.getTerminales);
router.post('/', authMiddleware, canAdmin, validate(terminalSchema), ctrl.createTerminal);
router.put('/:cve', authMiddleware, canAdmin, validate(terminalSchema.partial()), ctrl.updateTerminal);
router.delete('/:cve', authMiddleware, canDelete, ctrl.deleteTerminal);
router.post('/:cve/probar-conexion', authMiddleware, canAdmin, ctrl.probarConexion);

module.exports = router;
