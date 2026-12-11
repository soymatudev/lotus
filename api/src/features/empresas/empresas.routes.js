const express = require('express');
const router = express.Router();

const { getUserEmpresas, getAllEmpresas, getEmpresasPaginadas, getEmpresaByCve, updateEmpresa, setEmpresa, deleteEmpresa } = require('./empresas.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');

router.get('/mis-empresas', authMiddleware, getUserEmpresas);
router.get('/', authMiddleware, getAllEmpresas);
router.get('/paginated', authMiddleware, getEmpresasPaginadas);
router.get('/:cve', authMiddleware, getEmpresaByCve);
router.put('/:cve', authMiddleware, updateEmpresa);
router.post('/', authMiddleware, setEmpresa);
router.delete('/:cve', authMiddleware, deleteEmpresa);

module.exports = router;