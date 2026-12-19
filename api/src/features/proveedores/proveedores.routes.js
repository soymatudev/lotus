const express = require('express');
const router = express.Router();
const { z } = require('zod');

const ctrl = require('./proveedores.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const schema = z.object({
    codigo: z.string().max(20).optional().nullable(),
    razon_social: z.string().min(1).max(150),
    nombre_comercial: z.string().max(100).optional().nullable(),
    rfc: z.string().max(15).optional().nullable(),
    telefono: z.string().max(30).optional().nullable(),
    email: z.string().email().max(100).optional().nullable().or(z.literal('')),
    dias_credito: z.coerce.number().int().min(0).optional().default(0),
    status: z.boolean().optional(),
});

const canRead = requirePermission(['/inventarios/productos', '/inventarios/movimientos'], 'puede_leer');
const canWrite = requirePermission(['/inventarios/productos', '/inventarios/movimientos'], 'puede_escribir');
const canDelete = requirePermission(['/inventarios/productos', '/inventarios/movimientos'], 'puede_eliminar');

router.get('/', authMiddleware, canRead, ctrl.getAll);
router.get('/paginated', authMiddleware, canRead, ctrl.getPaginated);
router.get('/:cve', authMiddleware, canRead, ctrl.getById);
router.post('/', authMiddleware, canWrite, validate(schema), ctrl.create);
router.put('/:cve', authMiddleware, canWrite, validate(schema.partial()), ctrl.update);
router.delete('/:cve', authMiddleware, canDelete, ctrl.remove);

module.exports = router;
