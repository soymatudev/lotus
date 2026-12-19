const express = require('express');
const router = express.Router();
const { z } = require('zod');

const ctrl = require('./pos.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const crearTicketSchema = z.object({
    cve_caja: z.coerce.number().int().positive(),
    cve_cliente: z.coerce.number().int().positive().optional().nullable(),
    cve_lista_precio: z.coerce.number().int().positive().optional().nullable(),
    estatus_ticket: z.enum(['ABIERTO', 'PAUSADO', 'COTIZACION']).optional().default('ABIERTO'),
    notas: z.string().max(255).optional().nullable(),
});

const itemSchema = z.object({
    codigo: z.string().optional().nullable(),
    cve_producto: z.coerce.number().int().positive().optional().nullable(),
    cantidad: z.coerce.number().positive().optional().default(1),
    notas: z.string().max(150).optional().nullable(),
    nueva_linea: z.boolean().optional().default(false),
});

const updateItemSchema = z.object({
    cantidad: z.coerce.number().min(0).optional(),
    notas: z.string().max(150).optional().nullable(),
});

const cabeceraSchema = z.object({
    estatus_ticket: z.enum(['ABIERTO', 'PAUSADO', 'COTIZACION', 'CANCELADO']).optional(),
    cve_cliente: z.coerce.number().int().positive().optional().nullable(),
    cve_lista_precio: z.coerce.number().int().positive().optional().nullable(),
    notas: z.string().max(255).optional().nullable(),
});

const cobrarSchema = z.object({
    descuento_global_pct: z.coerce.number().min(0).max(100).optional().default(0),
    permitir_stock_negativo: z.boolean().optional().default(false),
    pagos: z
        .array(
            z.object({
                metodo_pago: z.enum([
                    'EFECTIVO',
                    'TARJETA_DEBITO',
                    'TARJETA_CREDITO',
                    'VALES',
                    'TRANSFERENCIA',
                    'CREDITO_CLIENTE',
                    'NOTA_CREDITO',
                ]),
                monto: z.coerce.number().positive(),
                monto_recibido: z.coerce.number().min(0).optional(),
                referencia: z.string().max(100).optional().nullable(),
                cve_terminal: z.coerce.number().int().positive().optional().nullable(),
                cve_transaccion_terminal: z.coerce.number().int().positive().optional().nullable(),
            })
        )
        .min(1),
});

const devolucionSchema = z.object({
    motivo: z.string().min(1).max(200),
    metodo_reembolso: z.enum(['EFECTIVO', 'TARJETA', 'CREDITO_CLIENTE', 'NOTA_CREDITO']).optional().default('EFECTIVO'),
    cve_turno: z.coerce.number().int().positive().optional().nullable(),
    partidas: z
        .array(
            z.object({
                cve_de_venta: z.coerce.number().int().positive(),
                cantidad: z.coerce.number().positive(),
                reingresa_inventario: z.boolean().optional().default(true),
            })
        )
        .optional(),
});

const canReadPos = requirePermission(['/ventas/pos', '/ventas/reportes', '/ventas/caja'], 'puede_leer');
const canWritePos = requirePermission('/ventas/pos', 'puede_escribir');
const canDeletePos = requirePermission('/ventas/pos', 'puede_eliminar');

router.get('/tickets', authMiddleware, canReadPos, ctrl.getTickets);
router.post('/tickets', authMiddleware, canWritePos, validate(crearTicketSchema), ctrl.crearTicket);
router.get('/tickets/:cve', authMiddleware, canReadPos, ctrl.getTicketById);
router.put('/tickets/:cve/estatus', authMiddleware, canWritePos, validate(cabeceraSchema), ctrl.actualizarCabecera);
router.post('/tickets/:cve/items', authMiddleware, canWritePos, validate(itemSchema), ctrl.agregarItem);
router.put('/tickets/:cve/items/:itemId', authMiddleware, canWritePos, validate(updateItemSchema), ctrl.actualizarItem);
router.delete('/tickets/:cve/items/:itemId', authMiddleware, canWritePos, ctrl.eliminarItem);
router.post('/tickets/:cve/cobrar', authMiddleware, canWritePos, validate(cobrarSchema), ctrl.cobrarTicket);

router.get('/ventas', authMiddleware, canReadPos, ctrl.getVentas);
router.get('/ventas/:cve', authMiddleware, canReadPos, ctrl.getVentaById);
router.post('/ventas/:cve/devolucion', authMiddleware, canDeletePos, validate(devolucionSchema), ctrl.crearDevolucion);

module.exports = router;
