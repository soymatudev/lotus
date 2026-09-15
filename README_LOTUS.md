Documento de Arquitectura y Diseño: Proyecto Lotus (POS & ERP)
1. Identidad del Proyecto
Nombre del Sistema: Lotus (Inspirado en el concepto de renacimiento y resiliencia).

Propósito: Sistema ERP modular y Punto de Venta (POS) híbrido (Local/Nube), diseñado inicialmente para cafeterías pero escalable multi-sucursal.

Entorno del Servidor Local: Fedora Linux (ideal para contenedores Docker, bases de datos locales y servicios en segundo plano).

Filosofía Operativa: Offline-First para la caja (operación continua aun sin internet) y sincronización asíncrona hacia la base de datos central en la nube.

2. Arquitectura de Red y Bases de Datos Híbridas
El sistema manejará un multi-tenancy o selección de conexiones a base de datos basada en Roles y Permisos de Usuario:

Base de Datos Local (Sucursal):

Alojada en el servidor Fedora de la cafetería.

Es la base principal para el módulo POS y operaciones diarias rápidas (ventas, impresión de tickets, control de inventario local en tiempo real).

Base de Datos Remota (Nube):

Base de datos centralizada.

Recibe la réplica/sincronización periódica de los movimientos de la sucursal (ventas, cortes de caja, mermas, inventarios).

Permite consultar métricas globales, consolidar información de múltiples sucursales y servir como respaldo histórico.

Mecanismo de Conexión Dinámica:

El usuario, al autenticarse, evalúa sus permisos.

Desde la interfaz se podrá alternar o conectar a la base local (para operación en barra y revisión rápida de inventario de sucursal) o a la remota (si se tienen los privilegios de administrador global y se requiere consultar datos históricos consolidados, o si la red local presenta fallas de conectividad con el servidor local pero hay acceso a internet).

3. Módulo de Pagos y Resiliencia (Offline & Online)
El flujo de cobro del POS contemplará 3 escenarios de pago diseñados para no detener la operación ante fallas de infraestructura:

Pago con Tarjeta (Online / API Mercado Pago):

Se ejecuta cuando hay conexión estable a internet.

Envía el monto directamente a la terminal de Mercado Pago mediante su API para automatizar el cobro y evitar errores de dedo en la terminal.

Pago en Efectivo (Independiente de Conexión):

Operación 100% local.

Calcula el cambio, abre el cajón de dinero (por pulso o eventos locales) y registra la transacción en la base de datos local de inmediato.

Pago con Transferencia (Modo de Contingencia / Offline de Red o API):

Se usa cuando el internet falla y la API de Mercado Pago no puede enlazarse digitalmente con el sistema.

El cliente realiza la transferencia desde su app bancaria de forma independiente, el cajero valida el comprobante visualmente o mediante notificación bancaria en su propio dispositivo, y el sistema registra la venta marcándola con este método de pago específico para su posterior conciliación.

4. Estructura Modular Propuesta (Heredada y Adaptada de ThunderSC)
Módulo Core / Auth: Control de usuarios, roles estrictos, permisos y selector dinámico de esquemas/bases de datos (Local vs. Remota).

Módulo Inventarios / Catálogos: Almacenes, insumos, productos de barra, recetas (descuento de inventario por receta al vender un café, ej: restar gramos de café y mililitros de leche) y mermas.

Módulo POS (Nuevo): Interfaz ágil optimizada para ventas rápidas, apertura/cierre de turnos de caja, manejo de tickets y los 3 métodos de pago descritos.

Módulo Administrativo / ERP: Reportes gerenciales, control de gastos/caja chica (adaptando la lógica previa de viáticos/gastos), y panel de supervisión.

Módulo de Sincronización: Script/servicio en background encargado de empaquetar y subir de forma segura los logs y transacciones locales hacia la nube de manera periódica.