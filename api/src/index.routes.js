const express = require('express');
const router = express.Router();

// Core, Seguridad y Permisos
const authRouter = require('./features/auth/auth.routes');
const healthRouter = require('./features/health/health.routes');
const modulosRouter = require('./features/modulos/modulos.routes');
const empresasRouter = require('./features/empresas/empresas.routes');
const permisosRouter = require('./features/permisos/permisos.routes');

// Catálogos Comerciales, Precios e Inventarios
const almacenesRouter = require('./features/almacenes/almacenes.routes');
const marcasRouter = require('./features/marcas/marcas.routes');
const clasificacionRouter = require('./features/clasificacion/clasificacion.routes');
const impuestosRouter = require('./features/impuestos/impuestos.routes');
const unidadesRouter = require('./features/unidades/unidades.routes');
const proveedoresRouter = require('./features/proveedores/proveedores.routes');
const clientesRouter = require('./features/clientes/clientes.routes');
const productosRouter = require('./features/productos/productos.routes');
const preciosRouter = require('./features/precios/precios.routes');
const inventariosRouter = require('./features/inventarios/inventarios.routes');

// Operación POS, Cajas/Turnos y Terminales Generales
const cajaRouter = require('./features/caja/caja.routes');
const terminalesRouter = require('./features/terminales/terminales.routes');
const posRouter = require('./features/pos/pos.routes');

// Add-on Opcional: Monitoreo de Sensores (refrigeradores / cuartos fríos)
const sensoresRouter = require('./features/sensores/sensores.routes');

router.use('/auth', authRouter);
router.use('/health', healthRouter);
router.use('/modulos', modulosRouter);
router.use('/empresas', empresasRouter);
router.use('/permisos', permisosRouter);

router.use('/almacenes', almacenesRouter);
router.use('/marcas', marcasRouter);
router.use('/clasificacion', clasificacionRouter);
router.use('/impuestos', impuestosRouter);
router.use('/unidades', unidadesRouter);
router.use('/proveedores', proveedoresRouter);
router.use('/clientes', clientesRouter);
router.use('/productos', productosRouter);
router.use('/precios', preciosRouter);
router.use('/inventarios', inventariosRouter);

router.use('/caja', cajaRouter);
router.use('/terminales', terminalesRouter);
router.use('/pos', posRouter);

router.use('/sensores', sensoresRouter);

module.exports = router;
