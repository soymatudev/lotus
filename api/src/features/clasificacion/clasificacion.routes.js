const express = require('express');
const router = express.Router();
const { z } = require('zod');

const ctrl = require('./clasificacion.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const deptoSchema = z.object({
    codigo: z.string().max(20).optional().nullable(),
    nombre: z.string().min(1).max(60),
    status: z.boolean().optional(),
});

const familiaSchema = z.object({
    cve_departamento: z.coerce.number().int().positive(),
    codigo: z.string().max(20).optional().nullable(),
    nombre: z.string().min(1).max(60),
    status: z.boolean().optional(),
});

const lineaSchema = z.object({
    cve_familia: z.coerce.number().int().positive(),
    codigo: z.string().max(20).optional().nullable(),
    nombre: z.string().min(1).max(60),
    status: z.boolean().optional(),
});

const canRead = requirePermission(['/inventarios/productos', '/inventarios/marcas'], 'puede_leer');
const canWrite = requirePermission(['/inventarios/productos', '/inventarios/marcas'], 'puede_escribir');
const canDelete = requirePermission(['/inventarios/productos', '/inventarios/marcas'], 'puede_eliminar');

router.get('/arbol', authMiddleware, canRead, ctrl.getArbol);

router.get('/departamentos', authMiddleware, canRead, ctrl.getDepartamentos);
router.post('/departamentos', authMiddleware, canWrite, validate(deptoSchema), ctrl.createDepartamento);
router.put('/departamentos/:cve', authMiddleware, canWrite, validate(deptoSchema.partial()), ctrl.updateDepartamento);
router.delete('/departamentos/:cve', authMiddleware, canDelete, ctrl.deleteDepartamento);

router.get('/familias', authMiddleware, canRead, ctrl.getFamilias);
router.post('/familias', authMiddleware, canWrite, validate(familiaSchema), ctrl.createFamilia);
router.put('/familias/:cve', authMiddleware, canWrite, validate(familiaSchema.partial()), ctrl.updateFamilia);
router.delete('/familias/:cve', authMiddleware, canDelete, ctrl.deleteFamilia);

router.get('/lineas', authMiddleware, canRead, ctrl.getLineas);
router.post('/lineas', authMiddleware, canWrite, validate(lineaSchema), ctrl.createLinea);
router.put('/lineas/:cve', authMiddleware, canWrite, validate(lineaSchema.partial()), ctrl.updateLinea);
router.delete('/lineas/:cve', authMiddleware, canDelete, ctrl.deleteLinea);

module.exports = router;
