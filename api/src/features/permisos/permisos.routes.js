const express = require('express');
const router = express.Router();
const { z } = require('zod');

const permisosController = require('./permisos.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const syncSchema = z.object({
    permisos: z.array(
        z.object({
            cve_modulo: z.coerce.number().int().positive(),
            puede_leer: z.boolean().optional().default(false),
            puede_escribir: z.boolean().optional().default(false),
            puede_eliminar: z.boolean().optional().default(false),
        })
    ),
});

const plantillaSchema = z.object({
    cve_usuario: z.coerce.number().int().positive(),
    cve_empresa: z.coerce.number().int().positive(),
    plantilla: z.enum(['SOLO_POS', 'SUPERVISOR_TIENDA', 'ERP_COMPLETO']),
});

router.get('/plantillas', authMiddleware, permisosController.getPlantillas);
router.get('/usuario/:cveUsuario', authMiddleware, permisosController.getPermisosByUsuario);
router.put(
    '/usuario/:cveUsuario/empresa/:cveEmpresa',
    authMiddleware,
    requirePermission('/seguridad/usuarios', 'puede_escribir'),
    validate(syncSchema),
    permisosController.syncPermisosUsuarioEmpresa
);
router.post(
    '/aplicar-plantilla',
    authMiddleware,
    requirePermission('/seguridad/usuarios', 'puede_escribir'),
    validate(plantillaSchema),
    permisosController.aplicarPlantilla
);

module.exports = router;
