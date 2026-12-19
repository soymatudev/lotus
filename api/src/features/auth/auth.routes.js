const express = require('express');
const router = express.Router();
const { z } = require('zod');

const {
    login,
    logout,
    register,
    profile,
    updateUsuario,
    deleteUsuario,
    getAllUsers,
    getAllUsersWithPermissions,
    getUserById,
    getUsuariosPaginados,
} = require('./auth.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const loginSchema = z.object({
    username: z.string().min(1, { message: 'El nombre de usuario es requerido.' }),
    password: z.string().min(1, { message: 'La contraseña es requerida.' }),
});

router.get('/users/paginated', authMiddleware, getUsuariosPaginados);
router.post('/login', validate(loginSchema), login);
router.post('/logout', logout);
router.post('/register', authMiddleware, requirePermission('/seguridad/usuarios', 'puede_escribir'), register);
router.get('/users', authMiddleware, getAllUsers);
router.get('/users-with-permissions', authMiddleware, getAllUsersWithPermissions);
router.get('/users/:cve', authMiddleware, getUserById);
router.delete('/users/:cve', authMiddleware, requirePermission('/seguridad/usuarios', 'puede_eliminar'), deleteUsuario);
router.get('/profile', authMiddleware, profile);
router.put('/profile/:cve', authMiddleware, requirePermission('/seguridad/usuarios', 'puede_escribir'), updateUsuario);

module.exports = router;
