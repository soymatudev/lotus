const express = require('express');
const router = express.Router();
const { z } = require('zod');

const ctrl = require('./unidades.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const createSchema = z.object({
    clave: z.string().min(1).max(10).transform((s) => s.toUpperCase()),
    nombre: z.string().min(1).max(30),
    clave_sat: z.string().max(10).optional().nullable(),
    permite_decimales: z.boolean().optional().default(false),
});

router.get('/', authMiddleware, ctrl.getAll);
router.post('/', authMiddleware, requirePermission('/inventarios/productos', 'puede_escribir'), validate(createSchema), ctrl.create);
router.put('/:cve', authMiddleware, requirePermission('/inventarios/productos', 'puede_escribir'), validate(createSchema.omit({ clave: true }).partial()), ctrl.update);
router.delete('/:cve', authMiddleware, requirePermission('/inventarios/productos', 'puede_eliminar'), ctrl.remove);

module.exports = router;
