const express = require('express');
const router = express.Router();
const { z } = require('zod');

const ctrl = require('./caja.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const cajaSchema = z.object({
    cve_sucursal: z.coerce.number().int().positive(),
    cve_almacen_venta: z.coerce.number().int().positive(),
    cve_terminal_default: z.coerce.number().int().positive().optional().nullable(),
    codigo: z.string().min(1).max(15),
    nombre: z.string().min(1).max(60),
    identificador_equipo: z.string().max(100).optional().nullable(),
    limite_efectivo_aviso: z.coerce.number().min(0).optional().default(10000),
    permite_credito: z.boolean().optional().default(false),
    config_impresora: z.any().optional().nullable(),
    config_bascula: z.any().optional().nullable(),
    status: z.boolean().optional(),
});

const abrirTurnoSchema = z.object({
    cve_caja: z.coerce.number().int().positive(),
    fondo_inicial: z.coerce.number().min(0),
    observaciones: z.string().max(150).optional(),
});

const movimientoCajaSchema = z.object({
    tipo: z.enum(['DOTACION', 'RETIRO', 'INGRESO', 'GASTO', 'PAGO_PROVEEDOR']),
    monto: z.coerce.number().min(0).optional(),
    concepto: z.string().min(1).max(150),
    cve_usuario_autoriza: z.coerce.number().int().positive().optional().nullable(),
    desglose_denominaciones: z
        .array(
            z.object({
                valor: z.coerce.number().positive(),
                cantidad: z.coerce.number().int().min(0),
                etiqueta: z.string().optional(),
            })
        )
        .optional()
        .nullable(),
});

const cerrarTurnoSchema = z.object({
    total_efectivo_cierre: z.coerce.number().min(0).optional(),
    desglose_denominaciones: z
        .array(
            z.object({
                valor: z.coerce.number().positive(),
                cantidad: z.coerce.number().int().min(0),
            })
        )
        .optional(),
    forzar_cierre: z.boolean().optional().default(false),
});

const canReadCaja = requirePermission(['/ventas/caja', '/ventas/pos'], 'puede_leer');
const canWriteCaja = requirePermission(['/ventas/caja', '/ventas/pos'], 'puede_escribir');
const canAdminCaja = requirePermission('/ventas/caja', 'puede_escribir');

router.get('/', authMiddleware, canReadCaja, ctrl.getCajas);
router.post('/', authMiddleware, canAdminCaja, validate(cajaSchema), ctrl.createCaja);
router.put('/:cve', authMiddleware, canAdminCaja, validate(cajaSchema.partial()), ctrl.updateCaja);

router.get('/denominaciones', authMiddleware, canReadCaja, ctrl.getDenominaciones);
router.get('/turno-activo', authMiddleware, canReadCaja, ctrl.getTurnoActivo);
router.get('/turnos', authMiddleware, canReadCaja, ctrl.getTurnosHistorial);
router.post('/turnos/abrir', authMiddleware, canWriteCaja, validate(abrirTurnoSchema), ctrl.abrirTurno);
router.post('/turnos/:cve/movimiento', authMiddleware, canWriteCaja, validate(movimientoCajaSchema), ctrl.registrarMovimiento);
router.get('/turnos/:cve/corte-x', authMiddleware, canReadCaja, ctrl.getCorteX);
router.post('/turnos/:cve/cerrar', authMiddleware, canWriteCaja, validate(cerrarTurnoSchema), ctrl.cerrarTurno);

module.exports = router;
