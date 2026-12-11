# Documentación Técnica de Arquitectura: Sistema Lotus & Lotmex (POS & ERP)

---

## 1. Identidad y Visión del Sistema

- **Nombre de la Aplicación:** **Lotus** (Punto de Venta / POS Local) & **Lotmex** (ERP Centralizador en la Nube).
- **Propósito:** Sistema híbrido Offline-First modular de Punto de Venta (POS) e Inventarios (ERP) orientado a **abarrotes, tiendas de conveniencia y tienda departamental**, con soporte multi-sucursal y pasarela agnóstica de terminales de pago.
- **Filosofía Operativa:**
  - **`lotus` (Base de Datos Local - Fedora Linux Server):** Operación en caja 100% resiliente y continua aún sin conexión a Internet.
  - **`lotmex` (Base de Datos Central - Cloud Server):** Consolidación multi-sucursal, auditorías globales, catálogo maestro, política central de precios (`de_polpr`) y facturación fiscal consolidada.

---

## 2. Convención de Nomenclatura de Base de Datos (`ma_*` y `de_*`)

Todas las tablas de las bases de datos `lotus` y `lotmex` respetan la convención:
- **`ma_*` (Maestro / Cabecera):** Entidades principales, documentos cabecera de transacciones o catálogos maestros (ej. `ma_producto`, `ma_caja`, `ma_ticket`, `ma_venta`, `ma_terminal`).
- **`de_*` (Detalle / Partidas):** Partidas hijo, códigos alternos, existencias por almacén, desgloses de pago o configuraciones dependientes (ej. `de_producto_codigo`, `de_existencia`, `de_producto_precio`, `de_ticket`, `de_venta`, `de_venta_pago`).

---

## 3. Arquitectura del Flujo de Venta: POS (`lotus`) vs Sincronización (`lotmex`)

### Flujo de Caja, Pagos Mixtos y Folios Únicos Multi-Sucursal

```
[ Caja POS (lotus) ]
       │
       ├── 1. Escaneo / Carrito ──>  ma_ticket (ABIERTO / PAUSADO / COTIZACION) + de_ticket
       │                             │ (Resuelve código alterno o báscula, escala mayoreo y promos)
       │
       ├── 2. Cobro Mixto       ──>  TerminalGateway (Manual Externa / Mercado Pago / PinPad)
       │                             │ Registra ma_terminal_transaccion
       │
       ├── 3. Finalizar Venta   ──>  ma_venta (Folio Prefijado Sucursal: 101000001) + de_venta + de_venta_pago
       │                             │ (Descuenta stock en de_existencia del almacén de la caja)
       │                             v
       └── 4. Sincronizador     ──>  Envía ma_venta + de_venta + de_venta_pago  ──>  [ Nube Central (lotmex) ]
```

1. **`ma_ticket` & `de_ticket` (Carrito Activo / En Espera / Cotización):** Permite pausar tickets en espera sin afectar inventario ni caja, así como emitir cotizaciones recuperables.
2. **`ma_venta` + `de_venta` + `de_venta_pago` (Venta Inmutable con Pagos Mixtos):** Permite liquidar un mismo ticket combinando Efectivo, Tarjeta (en una o varias terminales), Vales, Transferencia, Crédito cliente o Nota de crédito.
   - **Estructura del Folio:** Combina clave de sucursal y consecutivo (ej. Sucursal `101` + Consecutivo `000001` = **`101000001`**) para evitar colisiones al sincronizar con `lotmex`.

---

## 4. Arquitectura Agnóstica de Terminales de Pago (`TerminalGateway`)

El sistema desacopla la venta del proveedor de terminal bancaria mediante el patrón **Strategy / Adapter**:
- **`ma_terminal_proveedor`:** Catálogo de drivers (`MANUAL_EXTERNA`, `MERCADO_PAGO_POINT`, y preparados `BBVA_LDI`, `SANTANDER_MIT`, `CLIP`, `NETPAY`, `STRIPE_TERMINAL`).
- **`ma_terminal`:** Configuración por sucursal/caja (`modo_integracion`: `MANUAL`, `API_CLOUD`, `LOCAL_BRIDGE`, `device_id`, `ip_puerto`, credenciales y capacidades como `permite_msi` o `permite_cashback`).
- **`ma_terminal_transaccion`:** Bitácora unificada de intentos (`COBRO`, `CONSULTA`, `CANCELACION`, `DEVOLUCION`) con referencia externa, código de autorización, últimos 4 dígitos, tipo de tarjeta y texto de voucher.

---

## 5. Modelo de Facturación Fiscal (CFDI 4.0 - SAT México)

### A. Facturación Individual (Por Ticket)
- Se recopilan datos fiscales del cliente en `ma_cliente` (RFC, Razón Social, Régimen Fiscal, Código Postal y Uso de CFDI).
- Al timbrar el CFDI con el PAC se genera el UUID fiscal y se actualiza `estatus_factura = 'FACTURADO_INDIVIDUAL'` en `ma_venta`.

### B. Factura Global Diaria / Periódica (Público en General)
- Agrupa todas las ventas en `ma_venta` con `estatus_factura = 'PENDIENTE'` dirigidas a Público en General (`XAXX010101000`), desglosando IVA e IEPS por partida y cambiando su estatus a `EN_FACTURA_GLOBAL`.

---

## 6. Módulos del Sistema y Esquema de Tablas

### 1. Módulo Core (Seguridad, Usuarios, Empresas y Telegram Bot)
- **`ma_empresa`** y **`de_usuario_empresa`**: Configuración de BDs (`db_local`, `db_matriz`, `db_corp`), WebServices y nodos CEDIS/Tienda asignados al usuario.
- **`ma_sucursal`**, **`ma_usuario`**, **`ma_modulo`**, **`de_permiso`**, **`ma_almus`**, **`ma_telegramids`**.

### 2. Módulo Catálogo Comercial, Precios y Promociones
- **`ma_departamento`**, **`ma_familia`**, **`ma_linea`**, **`ma_marca`**, **`ma_unidad_medida`**, **`ma_impuesto`** (IVA/IEPS).
- **`ma_producto`** y **`de_producto_codigo`**: Productos con unidades de compra/venta, factor de empaque (`pza_caj`), venta por báscula (`es_pesable`) y múltiples códigos de barras alternos.
- **`ma_lista_precio`**, **`de_producto_precio`**, **`de_precio_historial`**, **`de_polpr`** *(Nube `lotmex`)*: Multi-precio (Público, Medio Mayoreo, Mayoreo, Caja, Socio) con escalas automáticas por volumen.
- **`ma_promocion`**, **`de_promocion`**: Combos, descuentos porcentuales/fijos, 2x1/NxM y descuentos por monto de ticket.
- **`ma_proveedor`**, **`de_producto_proveedor`**: Relación con proveedores y costos.

### 3. Módulo Almacén y Existencias
- **`ma_almacen`**, **`de_existencia`**, **`ma_movim_inventario`**, **`de_movim_inventario`**: Stock por producto y almacén (`PISO_VENTA`, `BODEGA`, `MERMAS`), costo promedio/último y Kardex.

### 4. Módulo Cajas, Turnos, POS y Devoluciones
- **`ma_caja`**, **`ma_denominacion`**, **`ma_caja_turno`**, **`de_caja_movimiento`**: Estaciones de cobro, dotación, retiros por denominación, arqueo y Corte X/Z.
- **`ma_ticket`**, **`de_ticket`**, **`ma_venta`**, **`de_venta`**, **`de_venta_pago`**, **`ma_devolucion`**, **`de_devolucion`**.

### 5. Módulo de Terminales de Pago
- **`ma_terminal_proveedor`**, **`ma_terminal`**, **`ma_terminal_transaccion`**.

### 6. Add-on Opcional: Monitoreo de Sensores (Cuartos Fríos / Refrigeradores)
- **`ma_equipo`**, **`ma_regzoro`**, **`ma_sesus`**, **`ma_unidad`**, **`de_zona`**: Módulo comercializable como extra para tiendas con refrigeración/congeladores, controlado por permisos y respaldado por `sensor-server.js`.
