const express = require('express');
const router = express.Router();
const { z } = require('zod');

const ctrl = require('./impuestos.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const schema = z.object({
    codigo: z.string().min(1).max(20),
    nombre: z.string().min(1).max(60),
    tasa: z.coerce.number().min(0),
    tipo_calculo: z.enum(['PORCENTAJE', 'CUOTA_FIJA']).optional().default('PORCENTAJE'),
    clave_sat: z.string().max(5).optional().default('002'),
    status: z.boolean().optional(),
});

router.get('/', authMiddleware, ctrl.getAll);
router.post('/', authMiddleware, requirePermission('/inventarios/productos', 'puede_escribir'), validate(schema), ctrl.create);
router.put('/:cve', authMiddleware, requirePermission('/inventarios/productos', 'puede_escribir'), validate(schema.partial()), ctrl.update);
router.delete('/:cve', authMiddleware, requirePermission('/inventarios/productos', 'puede_eliminar'), ctrl.remove);

module.exports = router;
