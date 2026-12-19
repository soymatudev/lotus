# Plan de Trabajo Definitivo: Lotus POS & ERP (Abarrotes, Tienda Departamental y Terminales Generales)

---

## 1. Decisiones de Alcance Confirmadas

1. **Prioridad de Negocio:** Arranque enfocado 100% en **Abarrotes y Productos Generales** (Fases 1 a 4), dejando las capacidades específicas de **Tienda Departamental** (variantes talla/color/modelo y números de serie) para una **Fase 6** posterior.
2. **Eliminación total de Insumos y Recetas:** Se retiran `ma_insumo` y `de_receta`. Toda la operación comercial gira en torno a `ma_producto` + códigos alternos (`de_producto_codigo`) + existencias por almacén (`de_existencia`).
3. **Limpieza de Módulos Heredados:**
   - **Se retira por completo:** `viajes` (`tr_viajes`, `tr_paradas_gastos`, `tr_evidencia`, `tr_notas_viaje`, `ma_catvj` y sus rutas/vistas) y los módulos ajenos de ThunderSC (`equipos` de inventario TI, `clasificacionesEquipo`, `departamentos` de RH, `empleados`, `backups`, `consultas`).
   - **Se conserva lo mínimo de `sensores` (Add-on comercializable):** Se mantienen únicamente las tablas esenciales de monitoreo (`ma_equipo`, `ma_regzoro`, `ma_sesus` — y `ma_unidad`/`de_zona` o simplificación equivalente) junto con [`sensor-server.js`](file:///var/www/lotus/api/sensor-server.js), el feature [`api/src/features/sensores`](file:///var/www/lotus/api/src/features/sensores) y la vista compacta [`SensoresDashboard.jsx`](file:///var/www/lotus/client/src/features/sensores/SensoresDashboard.jsx) (más widget *Sensor Quick View* en el Dashboard solo para usuarios con permiso).
4. **Terminales de Pago Generales + Mercado Pago:** Arquitectura agnóstica (`TerminalGateway` / Strategy-Adapter) iniciando con **Terminal Manual/Externa** y **Mercado Pago Point**, lista para sumar otros proveedores (BBVA/LDI, Santander/MIT, Clip, NetPay, Stripe Terminal).

---

## 2. Diagnóstico Base: `POS_Original` vs. Esquema Actual

Del análisis de [`POS.php`](file:///var/www/lotus/POS_Original/POS.php) y `POS_Original/admi/` (`MaArtic`, `DeAlter`, `DeExist`, `MaPrear`, `DePrear`, `DePolpr`, `MaPromo`, `DePromo`, `MaPromv`, `MaCaja`, `MaTienda`, `MaTicket`, `DeTicket`, `MaVenta`, `DeVenta`, `MaClien`), se incorporan los siguientes pilares operativos de abarrotes al esquema moderno de Lotus:

- **Catálogo multi-código y multi-empaque:** Varios códigos de barras por producto (`de_producto_codigo`: pieza, caja, paquete, proveedor) con factor de conversión (`factor_compra_venta`, `pza_caj`), además de venta por báscula/peso (`KG`) y lectura de códigos de barra con prefijo de gramaje (`2...`) como en `setItemTicket` de [`POS.php`](file:///var/www/lotus/POS_Original/POS.php).
- **Existencias y costos por almacén (`de_existencia`):** Stock separado por `(cve_producto, cve_almacen)` con costo promedio, último costo, mínimos/máximos y ubicación/pasillo.
- **Impuestos múltiples (`ma_impuesto`):** Hasta 2 impuestos por producto (IVA 16%/0%/Exento + IEPS porcentaje o cuota fija), indispensable en abarrotes.
- **Motor multi-precio y promociones:** Listas de precio (`Público`, `Medio Mayoreo`, `Mayoreo`, `Caja`, `Socio`), escalas automáticas por cantidad, reglas de redondeo, combos/2x1/NxM y descuentos escalonados por monto de ticket (`DSC123`).
- **Cajas físicas, turnos y pagos mixtos:** Estaciones de cobro (`ma_caja`), dotación inicial, retiros por denominaciones (`ma_denom`), tickets pausados y cotizaciones, pagos combinados (`de_venta_pago`) y devoluciones post-venta.

---

## 3. Estructura de Base de Datos (`schema.prisma` - Convención `ma_*` / `de_*`)

### 3.1. Core, Seguridad y Empresas *(Se conserva y depura)*
- `ma_empresa`, `de_usuario_empresa`, `ma_sucursal`, `ma_usuario`, `ma_modulo`, `de_permiso`, `ma_almus`, `ma_telegramids`.

### 3.2. Catálogo Comercial de Abarrotes e Impuestos *(Nuevo)*
| Tabla | Descripción |
| :--- | :--- |
| **`ma_departamento`**, **`ma_familia`**, **`ma_linea`** | Clasificación comercial jerárquica de 3 niveles (ej. Abarrotes → Bebidas → Refrescos). |
| **`ma_marca`** | Marcas comerciales asociadas a productos. |
| **`ma_unidad_medida`** | Unidades (`PZA`, `CAJ`, `PAQ`, `KG`, `GR`, `LT`, `ML`) con `clave_sat` y `permite_decimales`. |
| **`ma_impuesto`** | Catálogo fiscal (`IVA 16%`, `IVA 0%`, `EXENTO`, `IEPS 8%`, etc.) con `tasa`, `tipo_calculo` y `clave_sat`. |
| **`ma_producto`** | SKU maestro: `codigo_interno`, `nombre`, `descripcion`, clasificación (`departamento`/`familia`/`linea`), `cve_marca`, unidades y factores (`cve_unidad_compra`, `cve_unidad_venta`, `factor_compra_venta`), `es_pesable`, `maneja_caducidad`, `cve_impuesto_1`, `cve_impuesto_2`, `clave_sat`, `unidad_sat`, `imagen_url`, `status`. |
| **`de_producto_codigo`** | Múltiples códigos de barras por producto (`codigo_barras` único, `presentacion`: `PIEZA`/`CAJA`/`PAQUETE`, `factor_cantidad`, `es_principal`). |
| **`ma_proveedor` / `de_producto_proveedor`** | Proveedores, código del proveedor, último costo y tiempo de entrega. |

### 3.3. Inventarios Multi-Almacén y Kardex *(Reestructurado)*
| Tabla | Descripción |
| :--- | :--- |
| **`ma_almacen`** | Almacenes por sucursal (`PISO_VENTA`, `BODEGA`, `MERMAS`, `TRANSITO`). |
| **`de_existencia`** | Stock por `(cve_producto, cve_almacen)`: `stock_actual`, `stock_comprometido`, `stock_minimo`, `stock_maximo`, `costo_promedio`, `costo_ultimo`, `ubicacion`. |
| **`ma_movim_inventario` / `de_movim_inventario`** | Kardex completo de Entradas (compras), Salidas, Traspasos entre almacenes, Mermas, Ajustes y Devoluciones (vinculado directo a `cve_producto`). |

### 3.4. Listas de Precios, Políticas y Promociones *(Nuevo)*
| Tabla | Descripción |
| :--- | :--- |
| **`ma_lista_precio`** | Niveles de precio (`PUBLICO`, `MEDIO_MAYOREO`, `MAYOREO`, `CAJA`, `SOCIO`). |
| **`de_producto_precio`** | Precio por `(cve_producto, cve_lista_precio, cve_sucursal?)`: `precio_sin_impuesto`, `precio_publico`, `cantidad_minima` (escala automática por volumen) y `margen_actual`. |
| **`de_precio_historial`** | Auditoría de cambios de precio (`precio_anterior`, `precio_nuevo`, `cve_usuario`, `fecha_cambio`). |
| **`de_polpr`** | Política centralizada de márgenes y precios desde `lotmex` con vigencia (`fecha_inicio`, `fecha_fin`). |
| **`ma_promocion` / `de_promocion`** | Promociones (`PORCENTAJE`, `MONTO_FIJO`, `PRECIO_ESPECIAL`, `NXM`, `COMBO`, `DESCUENTO_TICKET`), vigencia por fechas/sucursal y exclusiones. |

### 3.5. Cajas, Turnos, Tickets, Ventas, Pagos Mixtos y Devoluciones *(Ampliado)*
| Tabla | Descripción |
| :--- | :--- |
| **`ma_caja`** | Estaciones físicas POS (`codigo`, `nombre`, `identificador_equipo`, `cve_almacen_venta`, `limite_efectivo_aviso`, `permite_credito`, `config_impresora`, `config_bascula`, `cve_terminal_default`). |
| **`ma_denominacion`** | Catálogo de billetes y monedas (`valor`, `tipo`, `orden`) para retiros y arqueo de caja. |
| **`ma_caja_turno`** | Turno ligado a `cve_caja`, `cve_sucursal`, `cve_usuario` con totales por método (`efectivo`, `tarjeta`, `vales`, `transferencia`, `credito`, `devoluciones`), arqueo y diferencias. |
| **`de_caja_movimiento`** | Dotaciones, retiros parciales, gastos, faltantes/sobrantes (con desglose opcional por denominación). |
| **`ma_ticket` / `de_ticket`** | Carrito activo, tickets pausados (`PAUSADO`) y cotizaciones (`COTIZACION`), guardando código escaneado, factor de unidad, lista de precio aplicada, descuentos, IVA/IEPS y promoción. |
| **`ma_venta` / `de_venta`** | Venta inmutable con folio único por sucursal/caja, impuestos desglosados (`impuesto_iva`, `impuesto_ieps`), `estatus_venta` (`PAGADO`, `DEVUELTO_PARCIAL`, `DEVUELTO_TOTAL`, `CANCELADO`), `estatus_factura` y `estatus_sync`. |
| **`de_venta_pago`** | **Pagos mixtos:** N formas de pago por venta (`EFECTIVO`, `TARJETA_DEBITO`, `TARJETA_CREDITO`, `VALES`, `TRANSFERENCIA`, `CREDITO_CLIENTE`, `NOTA_CREDITO`), `monto`, `monto_recibido`, `cambio`, `referencia`, `cve_terminal`, `cve_transaccion_terminal`. |
| **`ma_devolucion` / `de_devolucion`** | Devoluciones parciales o totales sobre `ma_venta` con motivo y reingreso automático a `de_existencia`. |

### 3.6. Arquitectura General de Terminales de Pago *(Nuevo)*
| Tabla | Descripción |
| :--- | :--- |
| **`ma_terminal_proveedor`** | Catálogo de drivers soportados: `MANUAL_EXTERNA`, `MERCADO_PAGO_POINT`, y preparados `BBVA_LDI`, `SANTANDER_MIT`, `CLIP`, `NETPAY`, `STRIPE_TERMINAL`. |
| **`ma_terminal`** | Terminales registradas por sucursal/caja (`nombre`, `cve_proveedor`, `cve_sucursal`, `modo_integracion`: `MANUAL`/`API_CLOUD`/`LOCAL_BRIDGE`, `device_id`, `ip_puerto`, `timeout_seg`, `config_credenciales` JSON, `permite_cashback`, `permite_msi`, `activo`). |
| **`ma_terminal_transaccion`** | Bitácora unificada de cobros, consultas, cancelaciones y devoluciones (`uuid_operacion`, `cve_terminal`, `cve_ticket`, `cve_venta`, `tipo_operacion`, `monto`, `cashback`, `estatus`, `codigo_autorizacion`, `referencia_externa`, `ultimos_4_digitos`, `marca_tarjeta`, `tipo_tarjeta`, `msi`, `voucher_texto`, `respuesta_cruda`). |

### 3.7. Clientes, Crédito, Facturación CFDI 4.0 y Add-on Sensores
- **`ma_cliente` / `de_cliente_movimiento`**: Datos fiscales SAT CFDI 4.0 + `tipo_cliente`, `cve_lista_precio`, `limite_credito`, `saldo_actual`, `dias_credito` y estado de cuenta (cargos/abonos).
- **`ma_factura` / `de_factura`**: CFDI 4.0 Individual y Global Diaria (`XAXX010101000`) con desglose de IVA/IEPS y formas de pago.
- **Add-on Sensores *(Mínimo opcional)*:** Se preservan en `schema.prisma` las tablas mínimas necesarias (`ma_equipo`, `ma_regzoro`, `ma_sesus`, `ma_unidad`, `de_zona`) para ofrecer el monitoreo de temperatura/refrigeradores como módulo adicional por permiso.

---

## 4. Arquitectura Agnóstica de Terminales (`TerminalGateway`)

El servicio `api/src/features/terminales/` implementará un patrón **Strategy / Adapter**:

```
[ POS Caja ] ──► [ TerminalService (Orquestador) ]
                       ├── Registra ma_terminal_transaccion (PENDIENTE)
                       ├── Instancia Adapter según ma_terminal.cve_proveedor
                       │
                       ├──► ManualExternalAdapter     (Cobro en cualquier terminal externa + captura de autorización/4 dígitos)
                       ├──► MercadoPagoPointAdapter   (API REST Orders/Point + Webhook / Polling + cancelación)
                       └──► [Futuros Adapters]        (LocalBridgeSocketAdapter para pinpads TCP/USB, Clip, NetPay, Stripe)
```

- **Operaciones estándar de la interfaz `ITerminalAdapter`:** `iniciarCobro()`, `consultarEstado()`, `cancelarIntento()`, `devolverPago()`, `probarConexion()`.
- **Resiliencia en caja:** Si una terminal integrada pierde conectividad o hay timeout, el cajero puede consultar el estatus o usar la terminal en modo `MANUAL_EXTERNA` sin detener la venta.

---

## 5. Plan de Trabajo por Fases (Prioridad Abarrotes)

### Fase 0: Limpieza Base y Documentación *(Completada)*
1. Retirar del backend y frontend el módulo `viajes` y los módulos no utilizados de ThunderSC (`equipos`, `clasificacionesEquipo`, `departamentos`, `empleados`, `backups`, `consultas`).
2. Aislar y mantener lo mínimo de `sensores` (rutas API, `sensor-server.js` y `SensoresDashboard.jsx` controlado por permisos).
3. Actualizar [`README_LOTUS.md`](file:///var/www/lotus/README_LOTUS.md), [`DOCUMENTACION_LOTUS.md`](file:///var/www/lotus/DOCUMENTACION_LOTUS.md) y [`RESUMEN_EJECUTIVO_LOTUS.md`](file:///var/www/lotus/RESUMEN_EJECUTIVO_LOTUS.md) al nuevo enfoque.

### Fase 1: Reestructuración de Base de Datos (`schema.prisma` + `seed.js`) *(Completada)*
1. Reescribir [`schema.prisma`](file:///var/www/lotus/api/prisma/schema.prisma) eliminando `ma_insumo`, `de_receta` y `tr_*`/`ma_catvj`; incorporando las tablas comerciales de abarrotes, multi-precio, promociones, cajas/pagos mixtos, terminales generales y el bloque mínimo de sensores.
2. Ejecutar migración/sincronización en PostgreSQL (`lotus`) y regenerar Prisma Client.
3. Reescribir [`seed.js`](file:///var/www/lotus/api/prisma/seed.js) con empresa/sucursal 101, almacenes (`Piso de Venta`, `Bodega`), `CAJA-01`, impuestos (`IVA 16%`, `IVA 0%`, `EXENTO`, `IEPS 8%`), departamentos/familias/líneas, productos de abarrotes (pieza, caja con código alterno, pesable por kg, producto con IEPS), listas de precios, denominaciones, terminales (`Manual General` y `Mercado Pago Point`) y módulos/permisos actualizados.

### Fase 2: Seguridad por Usuario/Empresa, Catálogos Comerciales, Precios e Inventarios (`/api` + `/client`)
1. **Permisos Granulares por Usuario y Empresa (`de_permiso` + `de_usuario_empresa`):**
   - **Backend (`/api/permisos`):** Recrear el feature `permisos` limpio sobre `de_permiso` (en lugar del archivo legado que consultaba `prisma.permisos`) para consultar y guardar permisos por `(cve_usuario, cve_empresa, cve_modulo)` con banderas `puede_leer`, `puede_escribir` y `puede_eliminar`, incluyendo perfiles/plantillas rápidas (ej. *Solo POS*, *Cajero + Caja*, *ERP Completo*).
   - **Contexto de Empresa Activa y Middleware:** Actualizar `/auth/profile` en `auth.service.js` para filtrar permisos por la empresa activa (`cve_empresa` vía query o header `x-empresa-id`), enviar `x-empresa-id` desde `ApiClient.js`, recargar menú/permisos al cambiar de empresa en `EmpresasDrawer.jsx`, e incorporar middleware `requirePermission(moduloRuta, accion)` para proteger en backend los endpoints de ERP frente a usuarios solo-POS.
   - **Frontend (`UsuarioForm.jsx` / Matriz de Permisos):** Actualizar `UsuarioForm.jsx` (que aún conserva referencias heredadas a `cve_permiso` y `'PCZMEX'`) para administrar la matriz real de `de_permiso` por **Usuario + Empresa** y módulo.
2. **Catálogos Comerciales:** CRUD de Departamentos/Familias/Líneas, Marcas, Impuestos, Unidades, Proveedores y Clientes (con crédito y SAT).
3. **Productos y Códigos Alternos:** CRUD de `ma_producto`, `de_producto_codigo` y listas de precios (`de_producto_precio` + historial).
4. **Inventarios:** Existencias por almacén (`de_existencia`), entradas por compra, traspasos entre almacenes, ajustes/mermas y Kardex.
5. **Motor de Precios y Promociones (`pricingEngine`):** Resolución de códigos de báscula (`prefijo 2`), conversión caja/pieza, precio automático por volumen/lista, promociones activas y desglose IVA/IEPS.

### Fase 3: Backend POS, Turnos de Caja y Terminales (`/api`)
1. **Cajas y Turnos:** Apertura con dotación, movimientos de caja chica, retiros parciales por denominaciones, Corte X y Corte Z.
2. **Terminales (`TerminalGateway`):** CRUD de terminales/proveedores, `ManualExternalAdapter`, `MercadoPagoPointAdapter` (con webhook + polling) y emisión de estado en tiempo real vía Socket.io.
3. **Operación POS y Devoluciones:** Carrito (`ma_ticket`/`de_ticket`), tickets pausados/cotizaciones, cobro atómico con **pagos mixtos** (`de_venta_pago`) y descuento en `de_existencia`, más devoluciones parciales/totales.

### Fase 4: Frontend POS Abarrotes, Catálogos y Dashboard Modular (`/client`)
1. **Dashboard Modular por Permisos:** Widgets de bienvenida/estado de caja, estadísticas rápidas de venta del día, accesos directos por rol, actividad reciente y *Sensor Quick View* (solo si el usuario tiene permiso de sensores).
2. **Pantalla POS de Alto Rendimiento:** Captura rápida por lector de códigos de barras y atajos de teclado (`F1`–`F12`), soporte de báscula, escalas de mayoreo visibles, tickets en espera, modal de **Cobro Multi-Método** (Efectivo + Terminales Generales / Mercado Pago + Vales + Crédito) e impresión térmica de ticket/voucher.
3. **Vistas Administrativas:** Gestión de Productos (códigos alternos, precios por volumen, existencias por almacén), Inventarios/Compras/Traspasos, Cajas/Cortes, Promociones, Clientes y Configurador de Terminales.

### Fase 5: Facturación CFDI 4.0 y Sincronización `lotus` ↔ `lotmex`
1. Timbrado CFDI 4.0 Individual y Factura Global Diaria con desglose correcto de IVA/IEPS y formas de pago.
2. Cola de sincronización Offline-First (`ma_sync_cola`) para consolidación multi-sucursal en `lotmex`.

### Fase 6: Extensión Tienda Departamental *(Iteración Posterior)*
1. Agregar tablas y UI para **variantes/atributos** (`ma_atributo`, `de_producto_variante`: talla, color, modelo), **lotes/caducidades** y **números de serie/garantías**, más impresión masiva de etiquetas con `bwip-js` / `zebraPrint.js`.
