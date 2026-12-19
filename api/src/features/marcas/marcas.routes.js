const express = require('express');
const router = express.Router();

const { getAllMarcas, getMarcaByCve, updateMarca, setMarca, deleteMarca, getMarcasPaginadas } = require('./marcas.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');

const canRead = requirePermission(['/inventarios/marcas', '/inventarios/productos'], 'puede_leer');
const canWrite = requirePermission('/inventarios/marcas', 'puede_escribir');
const canDelete = requirePermission('/inventarios/marcas', 'puede_eliminar');

router.get('/all', authMiddleware, canRead, getAllMarcas);
router.get('/:cve', authMiddleware, canRead, getMarcaByCve);
router.get('/', authMiddleware, canRead, getMarcasPaginadas);
router.put('/:cve', authMiddleware, canWrite, updateMarca);
router.post('/', authMiddleware, canWrite, setMarca);
router.delete('/:cve', authMiddleware, canDelete, deleteMarca);

module.exports = router;
