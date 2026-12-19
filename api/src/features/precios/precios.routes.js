const express = require('express');
const router = express.Router();
const { z } = require('zod');

const ctrl = require('./precios.controller');
const authMiddleware = require('../../shared/middleware/auth.middleware');
const { requirePermission } = require('../../shared/middleware/permission.middleware');
const validate = require('../../shared/middleware/validate.middleware');

const listaSchema = z.object({
    codigo: z.string().min(1).max(20),
    nombre: z.string().min(1).max(50),
    descripcion: z.string().max(150).optional().nullable(),
    orden: z.coerce.number().int().min(1).optional().default(1),
    es_default: z.boolean().optional().default(false),
    status: z.boolean().optional(),
});

const preciosProductoSchema = z.object({
    motivo: z.string().max(150).optional(),
    precios: z.array(
        z.object({
            cve_lista_precio: z.coerce.number().int().positive(),
            cve_sucursal: z.coerce.number().int().positive().optional().nullable(),
            precio_sin_impuesto: z.coerce.number().min(0).optional(),
            precio_publico: z.coerce.number().min(0).optional(),
            cantidad_minima: z.coerce.number().positive().optional().default(1),
            margen_actual: z.coerce.number().optional(),
            status: z.boolean().optional(),
        })
    ),
});

const politicaSchema = z.object({
    cve_producto: z.coerce.number().int().positive(),
    cve_sucursal: z.coerce.number().int().positive(),
    cve_lista_precio: z.coerce.number().int().positive(),
    tipo_margen: z.enum(['PORCENTAJE', 'MONTO']).optional().default('PORCENTAJE'),
    margen_ganancia_porcentual: z.coerce.number(),
    fecha_inicio: z.string().optional().nullable(),
    fecha_fin: z.string().optional().nullable(),
    activo: z.boolean().optional(),
});

const promocionSchema = z.object({
    codigo: z.string().min(1).max(30),
    nombre: z.string().min(1).max(100),
    descripcion: z.string().max(255).optional().nullable(),
    tipo_promocion: z.enum(['PORCENTAJE', 'MONTO_FIJO', 'PRECIO_ESPECIAL', 'NXM', 'COMBO', 'DESCUENTO_TICKET']),
    valor: z.coerce.number().min(0).optional().default(0),
    monto_minimo: z.coerce.number().min(0).optional().default(0),
    fecha_inicio: z.string().min(1),
    fecha_fin: z.string().min(1),
    cve_sucursal: z.coerce.number().int().positive().optional().nullable(),
    aplica_en_mayoreo: z.boolean().optional().default(false),
    status: z.boolean().optional(),
    detalles: z
        .array(
            z.object({
                cve_producto: z.coerce.number().int().positive().optional().nullable(),
                cve_departamento: z.coerce.number().int().positive().optional().nullable(),
                cve_familia: z.coerce.number().int().positive().optional().nullable(),
                rol: z.enum(['APLICA', 'REQUERIDO', 'BONIFICADO', 'EXCLUIDO']).optional().default('APLICA'),
                cantidad_requerida: z.coerce.number().positive().optional().default(1),
                cantidad_bonificada: z.coerce.number().min(0).optional().default(0),
                precio_especial: z.coerce.number().min(0).optional().nullable(),
            })
        )
        .optional(),
});

const cotizarSchema = z.object({
    cve_sucursal: z.coerce.number().int().positive().optional().nullable(),
    cve_almacen: z.coerce.number().int().positive().optional().nullable(),
    cve_cliente: z.coerce.number().int().positive().optional().nullable(),
    cve_lista_precio: z.coerce.number().int().positive().optional().nullable(),
    descuento_global_pct: z.coerce.number().min(0).max(100).optional().default(0),
    items: z
        .array(
            z.object({
                codigo: z.string().optional().nullable(),
                cve_producto: z.coerce.number().int().positive().optional().nullable(),
                cantidad: z.coerce.number().positive().optional().default(1),
            })
        )
        .min(1),
});

const resolverItemSchema = z.object({
    codigo: z.string().optional().nullable(),
    cve_producto: z.coerce.number().int().positive().optional().nullable(),
    cantidad: z.coerce.number().positive().optional().default(1),
    cve_sucursal: z.coerce.number().int().positive().optional().nullable(),
    cve_almacen: z.coerce.number().int().positive().optional().nullable(),
    cve_cliente: z.coerce.number().int().positive().optional().nullable(),
    cve_lista_precio: z.coerce.number().int().positive().optional().nullable(),
});

const canRead = requirePermission(['/inventarios/precios', '/inventarios/productos', '/ventas/pos'], 'puede_leer');
const canWrite = requirePermission('/inventarios/precios', 'puede_escribir');
const canDelete = requirePermission('/inventarios/precios', 'puede_eliminar');

router.post('/resolver-item', authMiddleware, canRead, validate(resolverItemSchema), ctrl.resolverItem);
router.post('/cotizar-carrito', authMiddleware, canRead, validate(cotizarSchema), ctrl.cotizarCarrito);

router.get('/listas', authMiddleware, canRead, ctrl.getListas);
router.post('/listas', authMiddleware, canWrite, validate(listaSchema), ctrl.createLista);
router.put('/listas/:cve', authMiddleware, canWrite, validate(listaSchema.partial()), ctrl.updateLista);

router.get('/producto/:cveProducto', authMiddleware, canRead, ctrl.getPreciosProducto);
router.put('/producto/:cveProducto', authMiddleware, canWrite, validate(preciosProductoSchema), ctrl.upsertPreciosProducto);
router.get('/historial/:cveProducto', authMiddleware, canRead, ctrl.getHistorialProducto);

router.get('/politicas', authMiddleware, canRead, ctrl.getPoliticas);
router.post('/politicas', authMiddleware, canWrite, validate(politicaSchema), ctrl.upsertPolitica);

router.get('/promociones', authMiddleware, canRead, ctrl.getPromociones);
router.post('/promociones', authMiddleware, canWrite, validate(promocionSchema), ctrl.createPromocion);
router.put('/promociones/:cve', authMiddleware, canWrite, validate(promocionSchema.partial()), ctrl.updatePromocion);
router.delete('/promociones/:cve', authMiddleware, canDelete, ctrl.deletePromocion);

module.exports = router;
