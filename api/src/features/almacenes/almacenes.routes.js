const express = require('express');
const router = express.Router();

const { getAlmacenesPaginados, getAllAlmacenes, getAlmacenesByCve, updateAlmacen, setAlmacen, deleteAlmacen } = require('./almacenes.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');

const canRead = requirePermission(['/inventarios/almacenes', '/inventarios/movimientos', '/ventas/pos'], 'puede_leer');
const canWrite = requirePermission('/inventarios/almacenes', 'puede_escribir');
const canDelete = requirePermission('/inventarios/almacenes', 'puede_eliminar');

router.get('/', authMiddleware, canRead, getAllAlmacenes);
router.get('/paginated', authMiddleware, canRead, getAlmacenesPaginados);
router.get('/:cve', authMiddleware, canRead, getAlmacenesByCve);
router.put('/:cve', authMiddleware, canWrite, updateAlmacen);
router.put('/delete/:cve', authMiddleware, canDelete, deleteAlmacen);
router.post('/', authMiddleware, canWrite, setAlmacen);

module.exports = router;
