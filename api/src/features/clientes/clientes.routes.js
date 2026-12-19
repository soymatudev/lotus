const express = require('express');
const router = express.Router();
const { z } = require('zod');

const ctrl = require('./clientes.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const schema = z.object({
    codigo: z.string().max(20).optional().nullable(),
    rfc: z.string().min(12).max(15).transform((s) => s.toUpperCase()),
    razon_social: z.string().min(1).max(150),
    nombre_comercial: z.string().max(120).optional().nullable(),
    regimen_fiscal: z.string().min(3).max(10),
    codigo_postal: z.string().min(5).max(10),
    email: z.string().email().max(100).optional().nullable().or(z.literal('')),
    telefono: z.string().max(30).optional().nullable(),
    tipo_cliente: z.enum(['PUBLICO', 'MAYORISTA', 'SOCIO', 'EMPRESA']).optional().default('PUBLICO'),
    cve_lista_precio: z.coerce.number().int().positive().optional().nullable(),
    limite_credito: z.coerce.number().min(0).optional().default(0),
    dias_credito: z.coerce.number().int().min(0).optional().default(0),
    uso_cfdi_predet: z.string().max(10).optional().default('G03'),
    status: z.boolean().optional(),
});

const abonoSchema = z.object({
    monto: z.coerce.number().positive(),
    referencia: z.string().max(100).optional(),
});

const canRead = requirePermission(['/ventas/clientes', '/ventas/pos', '/ventas/facturacion'], 'puede_leer');
const canWrite = requirePermission(['/ventas/clientes', '/ventas/pos'], 'puede_escribir');
const canDelete = requirePermission('/ventas/clientes', 'puede_eliminar');

router.get('/', authMiddleware, canRead, ctrl.getAll);
router.get('/paginated', authMiddleware, canRead, ctrl.getPaginated);
router.get('/:cve', authMiddleware, canRead, ctrl.getById);
router.post('/', authMiddleware, canWrite, validate(schema), ctrl.create);
router.put('/:cve', authMiddleware, canWrite, validate(schema.partial()), ctrl.update);
router.delete('/:cve', authMiddleware, canDelete, ctrl.remove);
router.post('/:cve/abono', authMiddleware, canWrite, validate(abonoSchema), ctrl.registrarAbono);

module.exports = router;
