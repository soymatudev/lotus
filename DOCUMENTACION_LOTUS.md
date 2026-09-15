# Documentación Técnica de Arquitectura: Sistema Lotus & Lotmex (POS & ERP)

---

## 1. Identidad y Visión del Sistema

- **Nombre de la Aplicación:** **Lotus** (Punto de Venta / POS Local) & **Lotmex** (ERP Centralizador en la Nube).
- **Propósito:** Sistema híbrido Offline-First modular de Punto de Venta (POS) y Administración de Insumos / Inventarios (ERP) diseñado para cafeterías y extensible a modelos multi-sucursal.
- **Filosofía Operativa:** 
  - **`lotus` (Base de Datos Local - Fedora Linux Server):** Operación en barra 100% resiliente y continua aún sin conexión a Internet.
  - **`lotmex` (Base de Datos Central - Cloud Server):** Consolidación multi-sucursal, auditorías globales, catálogo maestro, política central de precios y facturación fiscal consolidada.

---

## 2. Convención de Nomenclatura de Base de Datos (`ma_*` y `de_*`)

Todas las tablas de las bases de datos `lotus` y `lotmex` respetan estrictamente la convención:
- **`ma_*` (Maestro / Cabecera):** Representa entidades principales, documentos cabecera de transacciones o catálogos maestros (ej. `ma_ticket`, `ma_venta`, `ma_producto`, `ma_caja_turno`, `ma_telegramids`, `ma_almus`).
- **`de_*` (Detalle / Partidas):** Representa partidas hijo, renglones de documentos o configuraciones dependientes (ej. `de_ticket`, `de_venta`, `de_receta`, `de_polpr`, `de_permiso`).

---

## 3. Arquitectura del Flujo de Venta: POS (`lotus`) vs Sincronización (`lotmex`)

### Flujo de Caja y Folios Únicos Multi-Sucursal

```
[ Barra POS (lotus) ] 
       │
       ├── 1. Apertura de Carrito  ──>  ma_ticket (Folio borrador local) + de_ticket
       │
       ├── 2. Finalizar Cobro      ──>  ma_venta (Folio Consecutivo con Prefijo Sucursal, ej: 101000001) + de_venta
       │                                 │ (Descuenta insumos de de_receta en inventario local)
       │                                 v
       └── 3. Sincronizador Async  ──>  Envía ma_venta (101000001) + de_venta  ──>  [ Nube Central (lotmex) ]
```

1. **`ma_ticket` & `de_ticket` (Borrador de Carrito):** Mientras el cajero agrega productos en la pantalla del POS, se gestiona el borrador en `ma_ticket`. Permite tener carritos pendientes o pausados sin afectar la contabilidad.
2. **`ma_venta` & `de_venta` (Venta Concretada e Inmutable):** Al recibir el pago (Efectivo, Tarjeta o Transferencia), la transacción se sella en `ma_venta`.
   - **Estructura del Folio:** El folio de `ma_venta` combina la clave de la sucursal y un consecutivo (ej. Sucursal `101` + Ticket `000001` = **`101000001`**).
   - **Ventaja:** Al replicarse a la base de datos central `lotmex`, se evitan colisiones de IDs entre múltiples sucursales que operen simultáneamente de forma offline.

---

## 4. Modelo de Facturación Fiscal (CFDI 4.0 - SAT México)

El sistema soporta las dos modalidades exigidas por el SAT para puntos de venta:

### A. Facturación Individual (Por Ticket)
- Aplica cuando un cliente solicita factura nominativa por su consumo.
- Se recopilan los datos fiscales del cliente en `ma_cliente` (RFC, Razón Social, Régimen Fiscal, Código Postal y Uso de CFDI).
- El sistema timbra el CFDI con el PAC, genera el UUID fiscal del SAT y actualiza el campo `estatus_factura = 'FACTURADO_INDIVIDUAL'` en `ma_venta`.

### B. Factura Global Diaria / Periódica (Público en General)
- Al cierre del turno o jornada diaria, el sistema agrupa automáticamente todas las ventas registradas en `ma_venta` que tengan `estatus_factura = 'PENDIENTE'`.
- Se genera una **Factura Global** dirigida a Público en General (RFC genérico `XAXX010101000`), donde cada ticket no facturado individualmente se incluye como una partida del comprobante global.
- Al timbrar la Factura Global, las ventas correspondientes cambian su estatus a `EN_FACTURA_GLOBAL`.

---

## 5. Módulos del Sistema y Esquema de Tablas

### 1. Módulo Core (Seguridad, Usuarios y Telegram Bot)
- **`ma_empresa`**: Datos fiscales de la empresa emisora.
- **`ma_sucursal`**: Identificador de sucursales (distingue servidor `lotus` local vs `lotmex` central).
- **`ma_usuario`**: Catálogo de usuarios (sin campo rol fijo).
- **`ma_modulo`**: Rutas y funciones del sistema.
- **`de_permiso`**: Matriz de permisos granulares por usuario y módulo (`cve_usuario`, `cve_modulo`, `puede_leer`, `puede_escribir`, `puede_eliminar`).
- **`ma_almus`**: Permisos específicos de usuario para operaciones en almacenes/sucursales (`cve_usu`, `cve_alm`, `cns_sn`, `alt_sn`, `baj_sn`, `cam_sn`).
- **`ma_telegramids`**: Registro de IDs de Telegram para interacciones mediante bot (consultas de ventas diarias y métricas sin ingresar al panel web).

### 2. Módulo Inventarios, Recetas y Política de Precios
- **`ma_unidad_medida`**: Catálogo de unidades con equivalencia SAT (`GR`, `ML`, `PZA`, `H87`).
- **`ma_categoria`**: Clasificación de productos e insumos.
- **`ma_insumo`**: Materia prima (granos de café, leche, jarabes, vasos) con stock actual y costo unitario.
- **`ma_producto`**: Productos finales con `precio_base`, `precio_venta`, `aplica_receta`, `clave_sat` y `unidad_sat`.
- **`de_receta`**: Partidas de insumos y cantidades que integran cada producto.
- **`de_polpr`** *(Política de Precios Central - Nube `lotmex`)*: Define el porcentaje de margen de ganancia por producto y por sucursal. Sincroniza hacia `lotus` para actualizar los precios de venta locales.

### 3. Módulo Almacén y Movimientos
- **`ma_almacen`**: Bodega General, Barra, Mermas.
- **`ma_movim_inventario`** / **`de_movim_inventario`**: Registro de Entradas (compras), Salidas (ventas/mermas) y Ajustes.

### 4. Módulo Turnos y Caja Chica
- **`ma_caja_turno`**: Registro de apertura de turno, fondo inicial, totales por método de pago, arqueo físico al cierre y diferencias.
- **`de_caja_movimiento`**: Ingresos / retiros de caja chica durante el turno.

### 5. Módulo POS y Ventas
- **`ma_ticket`** / **`de_ticket`**: Borrador de carrito activo en la barra POS.
- **`ma_venta`** / **`de_venta`**: Venta inmutable con folio de sucursal, datos de pago SAT y estatus de facturación/sincronización.

### 6. Módulo de Viáticos / Compras en Campo (Fase 2)
- **`ma_catvj`**: Categorías de gastos.
- **`tr_viajes`**, **`tr_paradas_gastos`**, **`tr_evidencia`**, **`tr_notas_viaje`**: Registro móvil de salidas a compras de insumos en campo y carga de fotografías de vales/comprobantes.

---

## 6. Ejecución del Esquema en Prisma

El archivo [`schema.prisma`](file:///var/www/lotus/api/prisma/schema.prisma) ha sido reestructurado para integrar todas las entidades indicadas arriba.
