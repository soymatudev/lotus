const express = require('express');
const router = express.Router();
const { z } = require('zod');

const ctrl = require('./productos.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const codigoAlternoSchema = z.object({
    codigo_barras: z.string().min(1).max(50),
    presentacion: z.enum(['PIEZA', 'CAJA', 'PAQUETE', 'GRANEL', 'PROVEEDOR']).optional().default('PIEZA'),
    factor_cantidad: z.coerce.number().positive().optional().default(1),
    es_principal: z.boolean().optional().default(false),
});

const precioInicialSchema = z.object({
    cve_lista_precio: z.coerce.number().int().positive(),
    cve_sucursal: z.coerce.number().int().positive().optional().nullable(),
    precio_sin_impuesto: z.coerce.number().min(0),
    precio_publico: z.coerce.number().min(0),
    cantidad_minima: z.coerce.number().positive().optional().default(1),
    margen_actual: z.coerce.number().optional().default(0),
});

const existenciaInicialSchema = z.object({
    cve_almacen: z.coerce.number().int().positive(),
    stock_actual: z.coerce.number().optional().default(0),
    stock_minimo: z.coerce.number().optional().default(0),
    stock_maximo: z.coerce.number().optional().default(0),
    costo_promedio: z.coerce.number().optional().default(0),
    costo_ultimo: z.coerce.number().optional().default(0),
    ubicacion: z.string().max(50).optional().nullable(),
});

const productoBaseSchema = z.object({
    codigo_interno: z.string().min(1).max(50),
    nombre: z.string().min(1).max(120),
    descripcion: z.string().optional().nullable(),
    presentacion: z.string().max(60).optional().nullable(),
    cve_departamento: z.coerce.number().int().positive(),
    cve_familia: z.coerce.number().int().positive().optional().nullable(),
    cve_linea: z.coerce.number().int().positive().optional().nullable(),
    cve_marca: z.coerce.number().int().positive().optional().nullable(),
    cve_unidad_compra: z.string().max(10).optional().default('CAJ'),
    cve_unidad_venta: z.string().max(10).optional().default('PZA'),
    factor_compra_venta: z.coerce.number().positive().optional().default(1),
    cve_unidad_fraccion: z.string().max(10).optional().nullable(),
    factor_fraccion: z.coerce.number().positive().optional().default(1),
    es_pesable: z.boolean().optional().default(false),
    maneja_caducidad: z.boolean().optional().default(false),
    permite_descuento: z.boolean().optional().default(true),
    cve_impuesto_1: z.coerce.number().int().positive().optional().nullable(),
    cve_impuesto_2: z.coerce.number().int().positive().optional().nullable(),
    clave_sat: z.string().max(20).optional().nullable(),
    unidad_sat: z.string().max(10).optional().nullable(),
    imagen_url: z.string().optional().nullable(),
    status: z.boolean().optional(),
});

const createProductoSchema = productoBaseSchema.extend({
    codigos_alternos: z.array(codigoAlternoSchema).optional(),
    precios: z.array(precioInicialSchema).optional(),
    existencias: z.array(existenciaInicialSchema).optional(),
});

const proveedorLinkSchema = z.object({
    cve_proveedor: z.coerce.number().int().positive(),
    codigo_proveedor: z.string().max(50).optional().nullable(),
    ultimo_costo: z.coerce.number().min(0).optional().default(0),
    dias_entrega: z.coerce.number().int().min(0).optional().default(1),
    es_principal: z.boolean().optional().default(false),
});

const canRead = requirePermission(['/inventarios/productos', '/ventas/pos'], 'puede_leer');
const canWrite = requirePermission('/inventarios/productos', 'puede_escribir');
const canDelete = requirePermission('/inventarios/productos', 'puede_eliminar');

router.get('/', authMiddleware, canRead, ctrl.search);
router.get('/paginated', authMiddleware, canRead, ctrl.getPaginated);
router.get('/barcode/:codigo', authMiddleware, canRead, ctrl.getByBarcode);
router.get('/:cve', authMiddleware, canRead, ctrl.getById);
router.post('/', authMiddleware, canWrite, validate(createProductoSchema), ctrl.create);
router.put('/:cve', authMiddleware, canWrite, validate(productoBaseSchema.partial()), ctrl.update);
router.delete('/:cve', authMiddleware, canDelete, ctrl.remove);

router.post('/:cve/codigos', authMiddleware, canWrite, validate(codigoAlternoSchema), ctrl.addCodigoAlterno);
router.delete('/:cve/codigos/:codId', authMiddleware, canWrite, ctrl.removeCodigoAlterno);

router.post('/:cve/proveedores', authMiddleware, canWrite, validate(proveedorLinkSchema), ctrl.upsertProveedor);
router.delete('/:cve/proveedores/:provId', authMiddleware, canWrite, ctrl.removeProveedor);

module.exports = router;
