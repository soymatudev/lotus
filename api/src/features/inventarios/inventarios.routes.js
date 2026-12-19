const express = require('express');
const router = express.Router();
const { z } = require('zod');

const ctrl = require('./inventarios.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const movimientoSchema = z.object({
    cve_almacen: z.coerce.number().int().positive(),
    cve_almacen_destino: z.coerce.number().int().positive().optional().nullable(),
    cve_proveedor: z.coerce.number().int().positive().optional().nullable(),
    tipo_movimiento: z.enum([
        'ENTRADA_COMPRA',
        'SALIDA_VENTA',
        'TRASPASO',
        'AJUSTE_MAS',
        'AJUSTE_MENOS',
        'MERMA',
        'DEVOLUCION',
    ]),
    referencia: z.string().max(60).optional().nullable(),
    observaciones: z.string().optional().nullable(),
    permitir_negativo: z.boolean().optional().default(false),
    detalles: z
        .array(
            z.object({
                cve_producto: z.coerce.number().int().positive(),
                cantidad: z.coerce.number().positive(),
                costo_unitario: z.coerce.number().min(0).optional(),
                lote: z.string().max(40).optional().nullable(),
                fecha_caducidad: z.string().optional().nullable(),
            })
        )
        .min(1),
});

const conteoSchema = z.object({
    cve_almacen: z.coerce.number().int().positive(),
    observaciones: z.string().optional().nullable(),
    conteos: z
        .array(
            z.object({
                cve_producto: z.coerce.number().int().positive(),
                cantidad_fisica: z.coerce.number().min(0),
            })
        )
        .min(1),
});

const canRead = requirePermission(['/inventarios/movimientos', '/inventarios/almacenes', '/inventarios/productos', '/ventas/pos'], 'puede_leer');
const canWrite = requirePermission('/inventarios/movimientos', 'puede_escribir');

router.get('/existencias', authMiddleware, canRead, ctrl.getExistencias);
router.get('/alertas-stock', authMiddleware, canRead, ctrl.getAlertasStock);
router.get('/kardex', authMiddleware, canRead, ctrl.getKardex);
router.post('/movimiento', authMiddleware, canWrite, validate(movimientoSchema), ctrl.registrarMovimiento);
router.post('/conteo-fisico', authMiddleware, canWrite, validate(conteoSchema), ctrl.aplicarConteoFisico);

module.exports = router;
