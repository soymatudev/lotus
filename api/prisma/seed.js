const { PrismaClient } = require('./generated/prisma');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando carga de datos semilla para Lotus POS & ERP (Abarrotes y Terminales Generales)...');

  // 1. Limpieza de datos previos en orden inverso de dependencias
  await prisma.de_devolucion.deleteMany();
  await prisma.ma_devolucion.deleteMany();
  await prisma.de_venta_pago.deleteMany();
  await prisma.ma_terminal_transaccion.deleteMany();
  await prisma.de_cliente_movimiento.deleteMany();
  await prisma.de_factura.deleteMany();
  await prisma.de_venta.deleteMany();
  await prisma.ma_venta.deleteMany();
  await prisma.ma_factura.deleteMany();
  await prisma.de_ticket.deleteMany();
  await prisma.ma_ticket.deleteMany();
  await prisma.de_caja_movimiento.deleteMany();
  await prisma.ma_caja_turno.deleteMany();
  await prisma.ma_caja.deleteMany();
  await prisma.ma_denominacion.deleteMany();
  await prisma.ma_terminal.deleteMany();
  await prisma.ma_terminal_proveedor.deleteMany();
  await prisma.de_movim_inventario.deleteMany();
  await prisma.ma_movim_inventario.deleteMany();
  await prisma.de_existencia.deleteMany();
  await prisma.de_promocion.deleteMany();
  await prisma.ma_promocion.deleteMany();
  await prisma.de_polpr.deleteMany();
  await prisma.de_precio_historial.deleteMany();
  await prisma.de_producto_precio.deleteMany();
  await prisma.ma_lista_precio.deleteMany();
  await prisma.de_producto_proveedor.deleteMany();
  await prisma.ma_proveedor.deleteMany();
  await prisma.de_producto_codigo.deleteMany();
  await prisma.ma_producto.deleteMany();
  await prisma.ma_impuesto.deleteMany();
  await prisma.ma_unidad_medida.deleteMany();
  await prisma.ma_marca.deleteMany();
  await prisma.ma_linea.deleteMany();
  await prisma.ma_familia.deleteMany();
  await prisma.ma_departamento.deleteMany();
  await prisma.ma_almacen.deleteMany();
  await prisma.ma_almus.deleteMany();
  await prisma.de_usuario_empresa.deleteMany();
  await prisma.de_permiso.deleteMany();
  await prisma.ma_modulo.deleteMany();
  await prisma.ma_usuario.deleteMany();
  await prisma.ma_sucursal.deleteMany();
  await prisma.ma_empresa.deleteMany();
  await prisma.ma_cliente.deleteMany();
  await prisma.ma_sync_cola.deleteMany();
  await prisma.ma_telegramids.deleteMany();
  await prisma.ma_regzoro.deleteMany();
  await prisma.ma_equipo.deleteMany();
  await prisma.ma_unidad.deleteMany();
  await prisma.de_zona.deleteMany();
  await prisma.ma_sesus.deleteMany();
  await prisma.ma_chatids.deleteMany();

  console.log('✅ Base de datos limpiada.');

  // 2. Empresas Demo (Lotus Local & Lotmex Nube) y Sucursal
  const empresa1 = await prisma.ma_empresa.create({
    data: {
      clave: 1,
      nombre_corto: 'Lotus Local (Tienda 1)',
      razon_social: 'Lotus Comercial Abarrotes S.A. de C.V.',
      rfc: 'LOT260915ABC',
      url_servidor: 'http://127.0.0.1:4000',
      es_cedis: false,
      es_tienda: true,
      db_local: 'lotus',
      db_matriz: 'lotmex',
      ws_local_ip: 'http://127.0.0.1:4000/api',
      status: true,
    },
  });

  const empresa2 = await prisma.ma_empresa.create({
    data: {
      clave: 2,
      nombre_corto: 'Lotmex Cloud Central',
      razon_social: 'Lotmex Corporativo Nube S.A. de C.V.',
      rfc: 'LMX260915XYZ',
      url_servidor: 'https://cloud.lotmex.com',
      es_cedis: true,
      es_tienda: false,
      db_local: 'lotmex',
      db_matriz: 'lotmex',
      ws_matriz_dns: 'https://cloud.lotmex.com/api',
      status: true,
    },
  });

  const sucursal = await prisma.ma_sucursal.create({
    data: {
      clave: 101,
      cve_empresa: empresa1.clave,
      nombre: 'Sucursal Central - Abarrotes',
      direccion: 'Av. Hidalgo #450, Centro Histórico',
      telefono: '555-123-4567',
      es_local: true,
      status: true,
    },
  });

  // 3. Módulos del Sistema (ma_modulo)
  const modulosData = [
    { clave: 1, descri: 'Usuarios y Seguridad', ruta: '/seguridad/usuarios', menu: 'Seguridad.Usuarios' },
    { clave: 2, descri: 'Módulos y Permisos', ruta: '/seguridad/modulos', menu: 'Seguridad.Modulos' },
    { clave: 3, descri: 'Empresas y Bases de Datos', ruta: '/seguridad/empresas', menu: 'Seguridad.Empresas' },
    { clave: 4, descri: 'Catálogo de Productos', ruta: '/inventarios/productos', menu: 'Inventarios.Productos' },
    { clave: 5, descri: 'Marcas y Clasificación', ruta: '/inventarios/marcas', menu: 'Inventarios.Marcas' },
    { clave: 6, descri: 'Almacenes y Existencias', ruta: '/inventarios/almacenes', menu: 'Inventarios.Almacenes' },
    { clave: 7, descri: 'Movimientos y Kardex', ruta: '/inventarios/movimientos', menu: 'Inventarios.Movimientos' },
    { clave: 8, descri: 'Listas de Precios y Promociones', ruta: '/inventarios/precios', menu: 'Inventarios.Precios' },
    { clave: 9, descri: 'Punto de Venta (POS)', ruta: '/ventas/pos', menu: 'Ventas.POS' },
    { clave: 10, descri: 'Turnos y Cortes de Caja', ruta: '/ventas/caja', menu: 'Ventas.Caja' },
    { clave: 11, descri: 'Reportes de Ventas', ruta: '/ventas/reportes', menu: 'Ventas.Reportes' },
    { clave: 12, descri: 'Clientes y Crédito', ruta: '/ventas/clientes', menu: 'Ventas.Clientes' },
    { clave: 13, descri: 'Facturación CFDI', ruta: '/ventas/facturacion', menu: 'Ventas.Facturacion' },
    { clave: 14, descri: 'Terminales de Pago', ruta: '/configuracion/terminales', menu: 'Configuracion.Terminales' },
    { clave: 15, descri: 'Monitoreo de Sensores', ruta: '/monitoreo/sensores', menu: 'Monitoreo.Sensores' },
  ];

  for (const mod of modulosData) {
    await prisma.ma_modulo.create({ data: mod });
  }

  // 4. Usuarios y Permisos
  const passwordHashAdmin = await bcrypt.hash('admin123', 10);
  const passwordHashCajero = await bcrypt.hash('cajero123', 10);

  const adminUser = await prisma.ma_usuario.create({
    data: {
      username: 'admin',
      nombre_completo: 'Administrador General',
      hash_password: passwordHashAdmin,
      status: true,
    },
  });

  const cajeroUser = await prisma.ma_usuario.create({
    data: {
      username: 'cajero',
      nombre_completo: 'Cajero Mostrador 1',
      hash_password: passwordHashCajero,
      status: true,
    },
  });

  await prisma.de_usuario_empresa.createMany({
    data: [
      { cve_usuario: adminUser.clave, cve_empresa: empresa1.clave, status: true },
      { cve_usuario: adminUser.clave, cve_empresa: empresa2.clave, status: true },
      { cve_usuario: cajeroUser.clave, cve_empresa: empresa1.clave, status: true },
    ],
  });

  for (const mod of modulosData) {
    await prisma.de_permiso.create({
      data: {
        cve_usuario: adminUser.clave,
        cve_modulo: mod.clave,
        cve_empresa: empresa1.clave,
        puede_leer: true,
        puede_escribir: true,
        puede_eliminar: true,
      },
    });
  }

  const permisosCajero = [
    { cve_modulo: 4, puede_leer: true, puede_escribir: false, puede_eliminar: false },
    { cve_modulo: 9, puede_leer: true, puede_escribir: true, puede_eliminar: false },
    { cve_modulo: 10, puede_leer: true, puede_escribir: true, puede_eliminar: false },
    { cve_modulo: 12, puede_leer: true, puede_escribir: true, puede_eliminar: false },
  ];

  for (const perm of permisosCajero) {
    await prisma.de_permiso.create({
      data: {
        cve_usuario: cajeroUser.clave,
        cve_modulo: perm.cve_modulo,
        cve_empresa: empresa1.clave,
        puede_leer: perm.puede_leer,
        puede_escribir: perm.puede_escribir,
        puede_eliminar: perm.puede_eliminar,
      },
    });
  }

  // 5. Almacenes
  const almPiso = await prisma.ma_almacen.create({
    data: {
      cve_sucursal: sucursal.clave,
      codigo: 'ALM-PISO',
      nombre: 'Piso de Venta Principal',
      domicilio: 'Av. Hidalgo #450, Planta Baja',
      tipo: 'PISO_VENTA',
    },
  });

  const almBodega = await prisma.ma_almacen.create({
    data: {
      cve_sucursal: sucursal.clave,
      codigo: 'ALM-BOD',
      nombre: 'Bodega General',
      domicilio: 'Av. Hidalgo #450, Bodega Trasera',
      tipo: 'BODEGA',
    },
  });

  await prisma.ma_almus.create({
    data: { cve_usu: adminUser.clave, cve_alm: 'ALM-PISO', cns_sn: 'S', alt_sn: 'S', baj_sn: 'S', cam_sn: 'S' },
  });

  // 6. Unidades, Impuestos, Marcas y Clasificación 3 Niveles
  await prisma.ma_unidad_medida.createMany({
    data: [
      { clave: 'PZA', nombre: 'Pieza', clave_sat: 'H87', permite_decimales: false },
      { clave: 'CAJ', nombre: 'Caja', clave_sat: 'XBX', permite_decimales: false },
      { clave: 'PAQ', nombre: 'Paquete', clave_sat: 'XPK', permite_decimales: false },
      { clave: 'KG', nombre: 'Kilogramo', clave_sat: 'KGM', permite_decimales: true },
      { clave: 'GR', nombre: 'Gramo', clave_sat: 'GRM', permite_decimales: true },
      { clave: 'LT', nombre: 'Litro', clave_sat: 'LTR', permite_decimales: true },
      { clave: 'ML', nombre: 'Mililitro', clave_sat: 'MLT', permite_decimales: true },
    ],
  });

  const iva16 = await prisma.ma_impuesto.create({
    data: { codigo: 'IVA16', nombre: 'IVA 16%', tasa: 16.0, tipo_calculo: 'PORCENTAJE', clave_sat: '002' },
  });
  const iva0 = await prisma.ma_impuesto.create({
    data: { codigo: 'IVA0', nombre: 'IVA 0%', tasa: 0.0, tipo_calculo: 'PORCENTAJE', clave_sat: '002' },
  });
  const ieps8 = await prisma.ma_impuesto.create({
    data: { codigo: 'IEPS8', nombre: 'IEPS Alimentos No Básicos 8%', tasa: 8.0, tipo_calculo: 'PORCENTAJE', clave_sat: '003' },
  });

  const marcaCoca = await prisma.ma_marca.create({ data: { descri: 'Coca-Cola', type: 'BEBIDAS' } });
  const marcaSabritas = await prisma.ma_marca.create({ data: { descri: 'Sabritas', type: 'BOTANAS' } });
  const marcaLala = await prisma.ma_marca.create({ data: { descri: 'Lala', type: 'LACTEOS' } });
  const marcaGenerico = await prisma.ma_marca.create({ data: { descri: 'A Granel / Casa', type: 'GRANEL' } });

  const depAbarrotes = await prisma.ma_departamento.create({ data: { codigo: 'DEP-01', nombre: 'Abarrotes' } });
  const depGranel = await prisma.ma_departamento.create({ data: { codigo: 'DEP-02', nombre: 'Semillas y Granel' } });

  const famBebidas = await prisma.ma_familia.create({ data: { cve_departamento: depAbarrotes.clave, codigo: 'FAM-01', nombre: 'Bebidas' } });
  const famBotanas = await prisma.ma_familia.create({ data: { cve_departamento: depAbarrotes.clave, codigo: 'FAM-02', nombre: 'Botanas' } });
  const famLacteos = await prisma.ma_familia.create({ data: { cve_departamento: depAbarrotes.clave, codigo: 'FAM-03', nombre: 'Lácteos y Refrigerados' } });
  const famSemillas = await prisma.ma_familia.create({ data: { cve_departamento: depGranel.clave, codigo: 'FAM-04', nombre: 'Granos y Semillas' } });

  const linRefrescos = await prisma.ma_linea.create({ data: { cve_familia: famBebidas.clave, codigo: 'LIN-01', nombre: 'Refrescos' } });
  const linFrituras = await prisma.ma_linea.create({ data: { cve_familia: famBotanas.clave, codigo: 'LIN-02', nombre: 'Papas y Frituras' } });
  const linLeches = await prisma.ma_linea.create({ data: { cve_familia: famLacteos.clave, codigo: 'LIN-03', nombre: 'Leches UHT' } });
  const linFrijol = await prisma.ma_linea.create({ data: { cve_familia: famSemillas.clave, codigo: 'LIN-04', nombre: 'Frijol y Arroz' } });

  // 7. Listas de Precios
  const listaPublico = await prisma.ma_lista_precio.create({
    data: { codigo: 'PUBLICO', nombre: 'Público General', orden: 1, es_default: true },
  });
  const listaMedioMay = await prisma.ma_lista_precio.create({
    data: { codigo: 'MEDIO_MAYOREO', nombre: 'Medio Mayoreo', orden: 2 },
  });
  const listaMayoreo = await prisma.ma_lista_precio.create({
    data: { codigo: 'MAYOREO', nombre: 'Mayoreo / Caja', orden: 3 },
  });

  // 8. Productos de Abarrotes, Códigos Alternos, Precios y Existencias
  const prodCoca = await prisma.ma_producto.create({
    data: {
      codigo_interno: '750105530007',
      nombre: 'Refresco Coca-Cola Original 600ml',
      presentacion: 'Botella PET 600ml (Caja c/24)',
      cve_departamento: depAbarrotes.clave,
      cve_familia: famBebidas.clave,
      cve_linea: linRefrescos.clave,
      cve_marca: marcaCoca.clave,
      cve_unidad_compra: 'CAJ',
      cve_unidad_venta: 'PZA',
      factor_compra_venta: 24,
      cve_impuesto_1: iva16.clave,
      clave_sat: '50202306',
      unidad_sat: 'H87',
    },
  });

  await prisma.de_producto_codigo.createMany({
    data: [
      { cve_producto: prodCoca.clave, codigo_barras: '7501055300075', presentacion: 'PIEZA', factor_cantidad: 1, es_principal: true },
      { cve_producto: prodCoca.clave, codigo_barras: '17501055300072', presentacion: 'CAJA', factor_cantidad: 24, es_principal: false },
    ],
  });

  await prisma.de_producto_precio.createMany({
    data: [
      { cve_producto: prodCoca.clave, cve_lista_precio: listaPublico.clave, precio_sin_impuesto: 17.2414, precio_publico: 20.0, cantidad_minima: 1, margen_actual: 30.0 },
      { cve_producto: prodCoca.clave, cve_lista_precio: listaMedioMay.clave, precio_sin_impuesto: 15.9483, precio_publico: 18.5, cantidad_minima: 6, margen_actual: 22.0 },
      { cve_producto: prodCoca.clave, cve_lista_precio: listaMayoreo.clave, precio_sin_impuesto: 15.0862, precio_publico: 17.5, cantidad_minima: 24, margen_actual: 16.0 },
    ],
  });

  await prisma.de_existencia.createMany({
    data: [
      { cve_producto: prodCoca.clave, cve_almacen: almPiso.clave, stock_actual: 120, stock_minimo: 24, costo_promedio: 13.5, costo_ultimo: 13.5, ubicacion: 'Pasillo 1 - Refrigerador A' },
      { cve_producto: prodCoca.clave, cve_almacen: almBodega.clave, stock_actual: 480, stock_minimo: 96, costo_promedio: 13.5, costo_ultimo: 13.5, ubicacion: 'Rack B2' },
    ],
  });

  const prodSabritas = await prisma.ma_producto.create({
    data: {
      codigo_interno: '750101111561',
      nombre: 'Papas Sabritas Original 45g',
      presentacion: 'Bolsa 45g',
      cve_departamento: depAbarrotes.clave,
      cve_familia: famBotanas.clave,
      cve_linea: linFrituras.clave,
      cve_marca: marcaSabritas.clave,
      cve_unidad_compra: 'CAJ',
      cve_unidad_venta: 'PZA',
      factor_compra_venta: 30,
      cve_impuesto_1: iva16.clave,
      cve_impuesto_2: ieps8.clave,
      clave_sat: '50192100',
      unidad_sat: 'H87',
    },
  });

  await prisma.de_producto_codigo.create({
    data: { cve_producto: prodSabritas.clave, codigo_barras: '7501011115613', presentacion: 'PIEZA', factor_cantidad: 1, es_principal: true },
  });

  await prisma.de_producto_precio.createMany({
    data: [
      { cve_producto: prodSabritas.clave, cve_lista_precio: listaPublico.clave, precio_sin_impuesto: 14.5161, precio_publico: 18.0, cantidad_minima: 1, margen_actual: 28.0 },
      { cve_producto: prodSabritas.clave, cve_lista_precio: listaMedioMay.clave, precio_sin_impuesto: 13.3065, precio_publico: 16.5, cantidad_minima: 5, margen_actual: 20.0 },
    ],
  });

  await prisma.de_existencia.create({
    data: { cve_producto: prodSabritas.clave, cve_almacen: almPiso.clave, stock_actual: 85, stock_minimo: 15, costo_promedio: 11.2, costo_ultimo: 11.2, ubicacion: 'Pasillo 2 - Botanas' },
  });

  const prodFrijol = await prisma.ma_producto.create({
    data: {
      codigo_interno: '000101',
      nombre: 'Frijol Negro Querétaro a Granel',
      presentacion: 'Kilogramo',
      cve_departamento: depGranel.clave,
      cve_familia: famSemillas.clave,
      cve_linea: linFrijol.clave,
      cve_marca: marcaGenerico.clave,
      cve_unidad_compra: 'KG',
      cve_unidad_venta: 'KG',
      factor_compra_venta: 1,
      es_pesable: true,
      cve_impuesto_1: iva0.clave,
      clave_sat: '50405600',
      unidad_sat: 'KGM',
    },
  });

  await prisma.de_producto_codigo.create({
    data: { cve_producto: prodFrijol.clave, codigo_barras: '000101', presentacion: 'GRANEL', factor_cantidad: 1, es_principal: true },
  });

  await prisma.de_producto_precio.createMany({
    data: [
      { cve_producto: prodFrijol.clave, cve_lista_precio: listaPublico.clave, precio_sin_impuesto: 38.0, precio_publico: 38.0, cantidad_minima: 1, margen_actual: 26.0 },
      { cve_producto: prodFrijol.clave, cve_lista_precio: listaMayoreo.clave, precio_sin_impuesto: 34.0, precio_publico: 34.0, cantidad_minima: 10, margen_actual: 17.0 },
    ],
  });

  await prisma.de_existencia.create({
    data: { cve_producto: prodFrijol.clave, cve_almacen: almPiso.clave, stock_actual: 75.5, stock_minimo: 15, costo_promedio: 28.0, costo_ultimo: 28.0, ubicacion: 'Isla Granel' },
  });

  const prodLeche = await prisma.ma_producto.create({
    data: {
      codigo_interno: '750102051212',
      nombre: 'Leche Entera Lala 1 Litro',
      presentacion: 'Tetra Pak 1L',
      cve_departamento: depAbarrotes.clave,
      cve_familia: famLacteos.clave,
      cve_linea: linLeches.clave,
      cve_marca: marcaLala.clave,
      cve_unidad_compra: 'CAJ',
      cve_unidad_venta: 'PZA',
      factor_compra_venta: 12,
      maneja_caducidad: true,
      cve_impuesto_1: iva0.clave,
      clave_sat: '50131701',
      unidad_sat: 'H87',
    },
  });

  await prisma.de_producto_codigo.create({
    data: { cve_producto: prodLeche.clave, codigo_barras: '7501020512120', presentacion: 'PIEZA', factor_cantidad: 1, es_principal: true },
  });

  await prisma.de_producto_precio.create({
    data: { cve_producto: prodLeche.clave, cve_lista_precio: listaPublico.clave, precio_sin_impuesto: 29.5, precio_publico: 29.5, cantidad_minima: 1, margen_actual: 18.0 },
  });

  await prisma.de_existencia.create({
    data: { cve_producto: prodLeche.clave, cve_almacen: almPiso.clave, stock_actual: 48, stock_minimo: 12, costo_promedio: 24.0, costo_ultimo: 24.0, ubicacion: 'Refrigerador Lácteos' },
  });

  // 9. Denominaciones de Moneda/Billete
  await prisma.ma_denominacion.createMany({
    data: [
      { valor: 1000, etiqueta: '$1,000', tipo: 'BILLETE', orden: 1 },
      { valor: 500, etiqueta: '$500', tipo: 'BILLETE', orden: 2 },
      { valor: 200, etiqueta: '$200', tipo: 'BILLETE', orden: 3 },
      { valor: 100, etiqueta: '$100', tipo: 'BILLETE', orden: 4 },
      { valor: 50, etiqueta: '$50', tipo: 'BILLETE', orden: 5 },
      { valor: 20, etiqueta: '$20', tipo: 'BILLETE', orden: 6 },
      { valor: 10, etiqueta: '$10', tipo: 'MONEDA', orden: 7 },
      { valor: 5, etiqueta: '$5', tipo: 'MONEDA', orden: 8 },
      { valor: 2, etiqueta: '$2', tipo: 'MONEDA', orden: 9 },
      { valor: 1, etiqueta: '$1', tipo: 'MONEDA', orden: 10 },
      { valor: 0.5, etiqueta: '$0.50', tipo: 'MONEDA', orden: 11 },
    ],
  });

  // 10. Proveedores de Terminales, Terminales Iniciales y Caja 01
  const provManual = await prisma.ma_terminal_proveedor.create({
    data: { codigo: 'MANUAL_EXTERNA', nombre: 'Terminal Externa / Manual General', modo_soporte: 'MANUAL', requiere_bridge: false },
  });
  const provMP = await prisma.ma_terminal_proveedor.create({
    data: { codigo: 'MERCADO_PAGO_POINT', nombre: 'Mercado Pago Point', modo_soporte: 'API_CLOUD', requiere_bridge: false },
  });
  await prisma.ma_terminal_proveedor.createMany({
    data: [
      { codigo: 'CLIP', nombre: 'Clip Terminal', modo_soporte: 'API_CLOUD', requiere_bridge: false, activo: true },
      { codigo: 'NETPAY', nombre: 'NetPay Smart', modo_soporte: 'API_CLOUD', requiere_bridge: false, activo: true },
      { codigo: 'BBVA_LDI', nombre: 'BBVA PinPad (LDI Socket)', modo_soporte: 'LOCAL_BRIDGE', requiere_bridge: true, activo: true },
      { codigo: 'SANTANDER_MIT', nombre: 'Santander / MIT', modo_soporte: 'LOCAL_BRIDGE', requiere_bridge: true, activo: true },
      { codigo: 'STRIPE_TERMINAL', nombre: 'Stripe Terminal', modo_soporte: 'API_CLOUD', requiere_bridge: false, activo: true },
    ],
  });

  const termManual = await prisma.ma_terminal.create({
    data: {
      cve_sucursal: sucursal.clave,
      cve_proveedor: provManual.clave,
      codigo: 'TERM-EXT-01',
      nombre: 'Terminal Bancaria Externa (Mostrador 1)',
      modo_integracion: 'MANUAL',
      permite_msi: true,
      es_default: true,
      activo: true,
    },
  });

  await prisma.ma_terminal.create({
    data: {
      cve_sucursal: sucursal.clave,
      cve_proveedor: provMP.clave,
      codigo: 'TERM-MP-01',
      nombre: 'Mercado Pago Point Smart 1',
      modo_integracion: 'API_CLOUD',
      device_id: 'PAX_A910__DEMO_001',
      permite_msi: true,
      es_default: false,
      activo: true,
    },
  });

  await prisma.ma_caja.create({
    data: {
      cve_sucursal: sucursal.clave,
      cve_almacen_venta: almPiso.clave,
      cve_terminal_default: termManual.clave,
      codigo: 'CAJA-01',
      nombre: 'Caja Principal Mostrador 1',
      limite_efectivo_aviso: 10000,
      permite_credito: true,
    },
  });

  // 11. Cliente Público en General SAT
  await prisma.ma_cliente.create({
    data: {
      codigo: 'CTE-000',
      rfc: 'XAXX010101000',
      razon_social: 'Público en General',
      regimen_fiscal: '616',
      codigo_postal: '06000',
      tipo_cliente: 'PUBLICO',
      cve_lista_precio: listaPublico.clave,
    },
  });

  // 12. Catálogo Mínimo Add-on Sensores
  await prisma.ma_unidad.createMany({
    data: [
      { clave: 'TEM', descri: 'Temperatura / Humedad' },
      { clave: 'SIL', descri: 'Nivel / Silo' },
    ],
  });
  await prisma.de_zona.create({
    data: { descri: 'Refrigeradores y Cuarto Frío' },
  });

  console.log('✨ Carga de datos semilla completada con éxito.');
}

main()
  .catch((e) => {
    console.error('❌ Error ejecutando datos semilla:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
