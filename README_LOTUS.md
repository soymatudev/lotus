# Documentación de Arquitectura y Diseño: Proyecto Lotus (POS & ERP)

---

## 1. Identidad del Proyecto
- **Nombre del Sistema:** **Lotus** (Punto de Venta Local) & **Lotmex** (ERP Central en Nube).
- **Propósito:** Sistema ERP modular y Punto de Venta (POS) híbrido (Offline-First Local / Cloud Central), orientado a **abarrotes, productos generales y tienda departamental** con soporte multi-sucursal y arquitectura agnóstica de **terminales de pago generales** (incluyendo Mercado Pago Point).
- **Entorno del Servidor Local:** Fedora Linux (Contenedores Docker, bases de datos PostgreSQL `lotus` y servicios en segundo plano).
- **Filosofía Operativa:** Offline-First para la caja (operación continua en mostrador aun sin internet) y sincronización asíncrona hacia la base de datos central en la nube (`lotmex`).

---

## 2. Documento Principal de Especificación
Para consultar el desglose completo de la arquitectura, esquema relacional de tablas `ma_*` y `de_*`, flujo de ventas con folios de sucursal, pagos mixtos, terminales generales, facturación CFDI 4.0 y sistema de diseño visual Light-First, consulta:

👉 **[`RESUMEN_EJECUTIVO_LOTUS.md`](file:///var/www/lotus/RESUMEN_EJECUTIVO_LOTUS.md)**

---

## 3. Resumen de Estructura de Base de Datos (`lotus` / `lotmex`)

- **Core & Seguridad:** `ma_empresa`, `de_usuario_empresa`, `ma_sucursal`, `ma_usuario`, `ma_modulo`, `de_permiso`, `ma_almus`, `ma_telegramids`.
- **Catálogo Comercial, Impuestos & Unidades:** `ma_departamento`, `ma_familia`, `ma_linea`, `ma_marca`, `ma_unidad_medida`, `ma_impuesto`, `ma_producto`, `de_producto_codigo` (códigos de barras alternos y presentaciones), `ma_proveedor`, `de_producto_proveedor`.
- **Precios & Promociones:** `ma_lista_precio`, `de_producto_precio` (niveles y escalas por volumen), `de_precio_historial`, `de_polpr` (política central en nube `lotmex`), `ma_promocion`, `de_promocion`.
- **Almacén & Existencias:** `ma_almacen`, `de_existencia` (stock y costo por producto y almacén), `ma_movim_inventario`, `de_movim_inventario`.
- **Cajas, Turnos & Arqueos:** `ma_caja`, `ma_denominacion`, `ma_caja_turno`, `de_caja_movimiento`.
- **POS, Ventas & Devoluciones:** `ma_ticket`, `de_ticket` (carritos activos, pausados y cotizaciones) vs `ma_venta`, `de_venta`, `de_venta_pago` (pagos mixtos inmutables con folio prefijado por sucursal), `ma_devolucion`, `de_devolucion`.
- **Terminales de Pago (General + Mercado Pago):** `ma_terminal_proveedor`, `ma_terminal`, `ma_terminal_transaccion`.
- **Clientes, Crédito & Facturación SAT CFDI 4.0:** `ma_cliente`, `de_cliente_movimiento`, `ma_factura`, `de_factura` (Individual y Factura Global Diaria a Público en General).
- **Add-on Opcional de Sensores (Cuartos Fríos / Refrigeradores):** `ma_equipo`, `ma_regzoro`, `ma_sesus`, `ma_unidad`, `de_zona`.

---

## 4. Estado de Ejecución

- **Fase 0 (Limpieza y Enfoque):** Retirados módulos heredados ajenos y `viajes`; conservado módulo mínimo de `sensores` como add-on comercializable.
- **Base de Datos PostgreSQL:** Esquema reestructurado en [`schema.prisma`](file:///var/www/lotus/api/prisma/schema.prisma) para abarrotes, pagos mixtos y terminales generales.
- **Módulo & Selector de Empresas:**
  - Drawer lateral derecho (`EmpresasDrawer.jsx`) para cambio dinámico de contexto de base de datos activa.
  - Vista administrativa (`EmpresasPage.jsx`) con gestión de WebServices, nodos CEDIS/Tienda y asignación de usuarios (`de_usuario_empresa`).
- **Autenticación:** Dual (Cookies HTTP-Only + Header `Authorization: Bearer <token>`).
- **Sistema Visual (Frontend):** Light-First con conmutador de tema Claro ☀️ / Oscuro 🌙 (`darkMode: 'class'`), paleta desaturada minimalista y árbol de menú jerárquico acumulativo.
