# 🌸 Resumen Ejecutivo de Arquitectura y Diseño: Proyecto Lotus & Lotmex

---

## 1. Identidad y Propósito del Proyecto

- **Lotus (Punto de Venta Local):** Sistema POS e Inventarios **Offline-First** para **abarrotes, productos generales y tienda departamental**, alojado en servidor local Fedora Linux (PostgreSQL `lotus`). Garantiza operabilidad continua en caja aun sin Internet.
- **Lotmex (ERP Central en Nube):** Sistema ERP en la nube (PostgreSQL `lotmex`) encargado de consolidación multi-sucursal, auditoría de ventas, política central de precios (`de_polpr`) y Facturación Global.

---

## 2. Estándar de Nomenclatura de Base de Datos (`ma_*` y `de_*`)

### Tablas Maestras / Cabeceras (`ma_*`)
- **Core y Seguridad:** `ma_empresa`, `ma_sucursal`, `ma_usuario`, `ma_modulo`, `ma_almus`, `ma_telegramids`.
- **Catálogo Comercial:** `ma_departamento`, `ma_familia`, `ma_linea`, `ma_marca`, `ma_unidad_medida`, `ma_impuesto`, `ma_producto`, `ma_proveedor`.
- **Precios y Promociones:** `ma_lista_precio`, `ma_promocion`.
- **Almacén y Caja:** `ma_almacen`, `ma_movim_inventario`, `ma_caja`, `ma_denominacion`, `ma_caja_turno`.
- **POS y Devoluciones:** `ma_ticket`, `ma_venta`, `ma_devolucion`.
- **Terminales de Pago:** `ma_terminal_proveedor`, `ma_terminal`, `ma_terminal_transaccion`.
- **Clientes y CFDI 4.0:** `ma_cliente`, `ma_factura`.
- **Add-on Sensores *(Opcional)*:** `ma_equipo`, `ma_regzoro`, `ma_sesus`, `ma_unidad`.

### Tablas Detalle / Partidas (`de_*`)
- **Seguridad:** `de_usuario_empresa`, `de_permiso`.
- **Catálogo, Precios e Inventario:** `de_producto_codigo` (múltiples códigos de barras), `de_producto_proveedor`, `de_existencia` (stock/costo por almacén), `de_producto_precio`, `de_precio_historial`, `de_polpr` *(Nube `lotmex`)*, `de_promocion`, `de_movim_inventario`.
- **Caja, POS y Devoluciones:** `de_caja_movimiento`, `de_ticket`, `de_venta`, `de_venta_pago` (pagos mixtos), `de_devolucion`.
- **Clientes y CFDI 4.0:** `de_cliente_movimiento`, `de_factura`.
- **Add-on Sensores *(Opcional)*:** `de_zona`.

---

## 3. Arquitectura del Flujo de Venta y Terminales Generales

```
[ Caja POS (lotus) ]
       │
       ├── 1. Carrito / Báscula ──>  ma_ticket + de_ticket (códigos alternos, escalas de mayoreo, promos)
       │
       ├── 2. Cobro con Tarjeta ──>  TerminalGateway (Manual Externa / Mercado Pago Point / Otros)
       │
       ├── 3. Finalizar Cobro   ──>  ma_venta (Folio: 101000001) + de_venta + de_venta_pago
       │                              │ (Descuento automático en de_existencia del almacén)
       │                              v
       └── 4. Sincronización    ──>  Envía venta y pagos  ──>  [ Nube Central (lotmex) ]
```

- **Terminales Agnósticas:** Cualquier caja puede operar con **Terminal Manual/Externa** (sin integración directa, capturando autorización/referencia), con **Mercado Pago Point** (API + webhook/polling) o con futuros adaptadores bancarios locales bajo el mismo flujo contable.

---

## 4. Esquema de Facturación Fiscal CFDI 4.0 (SAT México)

1. **Facturación Individual:** Emisión nominativa por ticket vinculando `ma_cliente` con `ma_factura` y marcando `ma_venta` como `FACTURADO_INDIVIDUAL`.
2. **Factura Global Diaria:** Agrupación de ventas con `estatus_factura = 'PENDIENTE'` hacia Público en General (`XAXX010101000`), conservando el desglose de IVA e IEPS.

---

## 5. Sistema de Diseño e Identidad Visual (Lotus Theme)

- **Filosofía Visual:** **Light-First (Modo Claro por Defecto)** optimizado para lectura rápida en mostrador de abarrotes/tienda, con soporte completo de Modo Oscuro (`darkMode: 'class'`).
- **Paleta:** Fondo neutro `#F8FAFC` / `#FFFFFF` (claro) y `#090D16` / `#0F172A` (oscuro), con acento primario Rosa Loto (`#E11D48` / `rose-600`).
- **Dashboard Modular por Permisos:** Widgets configurables (bienvenida, estadísticas de caja/turno, accesos rápidos, alertas de stock y *Sensor Quick View* únicamente para usuarios con permiso de sensores).
