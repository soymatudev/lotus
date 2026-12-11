const express = require('express');
const router = express.Router();

// Módulos Core, Seguridad y Catálogos Base
const authRouter = require('./features/auth/auth.routes');
const healthRouter = require('./features/health/health.routes');
const modulosRouter = require('./features/modulos/modulos.routes');
const empresasRouter = require('./features/empresas/empresas.routes');
const almacenesRouter = require('./features/almacenes/almacenes.routes');
const marcasRouter = require('./features/marcas/marcas.routes');

// Add-on Opcional: Monitoreo de Sensores (refrigeradores / cuartos fríos)
const sensoresRouter = require('./features/sensores/sensores.routes');

router.use('/auth', authRouter);
router.use('/health', healthRouter);
router.use('/modulos', modulosRouter);
router.use('/empresas', empresasRouter);
router.use('/almacenes', almacenesRouter);
router.use('/marcas', marcasRouter);
router.use('/sensores', sensoresRouter);

module.exports = router;
