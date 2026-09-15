const { PrismaClient } = require('./generated/prisma');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando carga de datos semilla para Lotus (POS & ERP)...');

  // 1. Limpieza de datos previos (en orden inverso de relaciones)
  await prisma.de_factura.deleteMany();
  await prisma.ma_factura.deleteMany();
  await prisma.de_venta.deleteMany();
  await prisma.ma_venta.deleteMany();
  await prisma.de_ticket.deleteMany();
  await prisma.ma_ticket.deleteMany();
  await prisma.de_caja_movimiento.deleteMany();
  await prisma.ma_caja_turno.deleteMany();
  await prisma.de_movim_inventario.deleteMany();
  await prisma.ma_movim_inventario.deleteMany();
  await prisma.de_receta.deleteMany();
  await prisma.de_polpr.deleteMany();
  await prisma.ma_producto.deleteMany();
  await prisma.ma_insumo.deleteMany();
  await prisma.ma_categoria.deleteMany();
  await prisma.ma_unidad_medida.deleteMany();
  await prisma.ma_almus.deleteMany();
  await prisma.de_permiso.deleteMany();
  await prisma.ma_modulo.deleteMany();
  await prisma.tr_evidencia.deleteMany();
  await prisma.tr_paradas_gastos.deleteMany();
  await prisma.tr_notas_viaje.deleteMany();
  await prisma.tr_viajes.deleteMany();
  await prisma.ma_catvj.deleteMany();
  await prisma.ma_almacen.deleteMany();
  await prisma.ma_usuario.deleteMany();
  await prisma.ma_sucursal.deleteMany();
  await prisma.ma_empresa.deleteMany();
  await prisma.ma_cliente.deleteMany();
  await prisma.ma_telegramids.deleteMany();

  console.log('✅ Base de datos limpiada.');

  // 2. Empresa y Sucursal
  const empresa = await prisma.ma_empresa.create({
    data: {
      clave: 1,
      rfc: 'LOT260915ABC',
      nombre: 'Cafetería Lotus S.A. de C.V.',
      nomcor: 'Lotus Cafetería',
      status: true,
    },
  });

  const sucursal = await prisma.ma_sucursal.create({
    data: {
      clave: 101,
      cve_empresa: empresa.clave,
      nombre: 'Sucursal Central - Barra 1',
      direccion: 'Av. Hidalgo #450, Centro Histórico',
      telefono: '555-123-4567',
      es_local: true,
      status: true,
    },
  });

  console.log(`✅ Empresa (${empresa.nombre}) y Sucursal (${sucursal.nombre}) creadas.`);

  // 3. Módulos del Sistema (ma_modulo)
  const modulosData = [
    { clave: 1, descri: 'Usuarios y Seguridad', ruta: '/seguridad/usuarios', menu: 'Seguridad.Usuarios' },
    { clave: 2, descri: 'Módulos y Permisos', ruta: '/seguridad/modulos', menu: 'Seguridad.Modulos' },
    { clave: 3, descri: 'Catálogo de Insumos', ruta: '/inventarios/insumos', menu: 'Inventarios.Insumos' },
    { clave: 4, descri: 'Catálogo de Productos', ruta: '/inventarios/productos', menu: 'Inventarios.Productos' },
    { clave: 5, descri: 'Recetas y Costos', ruta: '/inventarios/recetas', menu: 'Inventarios.Recetas' },
    { clave: 6, descri: 'Reportes de Inventario', ruta: '/inventarios/reportes', menu: 'Inventarios.Reportes' },
    { clave: 7, descri: 'Punto de Venta (POS)', ruta: '/ventas/pos', menu: 'Ventas.POS' },
    { clave: 8, descri: 'Turnos y Cortes de Caja', ruta: '/ventas/caja', menu: 'Ventas.Caja' },
    { clave: 9, descri: 'Reportes de Ventas', ruta: '/ventas/reportes', menu: 'Ventas.Reportes' },
    { clave: 10, descri: 'Facturación CFDI', ruta: '/ventas/facturacion', menu: 'Ventas.Facturacion' },
    { clave: 11, descri: 'Viáticos y Compras en Campo', ruta: '/administracion/viaticos', menu: 'Administracion.Viaticos' },
  ];

  for (const mod of modulosData) {
    await prisma.ma_modulo.create({ data: mod });
  }
  console.log('✅ Módulos creados.');

  // 4. Usuarios (Admin y Cajero)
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
      nombre_completo: 'Cajero de Barra 1',
      hash_password: passwordHashCajero,
      status: true,
    },
  });

  console.log(`✅ Usuarios creados: admin (ID: ${adminUser.clave}), cajero (ID: ${cajeroUser.clave}).`);

  // 5. Asignación de Permisos Granulares (de_permiso)
  // El Admin tiene permisos TOTALES (Lectura, Escritura, Eliminación) en TODOS los módulos
  for (const mod of modulosData) {
    await prisma.de_permiso.create({
      data: {
        cve_usuario: adminUser.clave,
        cve_modulo: mod.clave,
        cve_empresa: empresa.clave,
        puede_leer: true,
        puede_escribir: true,
        puede_eliminar: true,
      },
    });
  }

  // El Cajero tiene acceso a POS (6), Caja (7), Lectura de Insumos (3) y Productos (4)
  const permisosCajero = [
    { cve_modulo: 3, puede_leer: true, puede_escribir: false, puede_eliminar: false },
    { cve_modulo: 4, puede_leer: true, puede_escribir: false, puede_eliminar: false },
    { cve_modulo: 6, puede_leer: true, puede_escribir: true, puede_eliminar: false },
    { cve_modulo: 7, puede_leer: true, puede_escribir: true, puede_eliminar: false },
  ];

  for (const perm of permisosCajero) {
    await prisma.de_permiso.create({
      data: {
        cve_usuario: cajeroUser.clave,
        cve_modulo: perm.cve_modulo,
        cve_empresa: empresa.clave,
        puede_leer: perm.puede_leer,
        puede_escribir: perm.puede_escribir,
        puede_eliminar: perm.puede_eliminar,
      },
    });
  }
  console.log('✅ Permisos granulares asignados.');

  // Permisos de Almacén por usuario (ma_almus)
  await prisma.ma_almus.create({
    data: { cve_usu: adminUser.clave, cve_alm: '101', cns_sn: 'S', alt_sn: 'S', baj_sn: 'S', cam_sn: 'S' },
  });
  await prisma.ma_almus.create({
    data: { cve_usu: cajeroUser.clave, cve_alm: '101', cns_sn: 'S', alt_sn: 'S', baj_sn: 'N', cam_sn: 'S' },
  });

  // 6. Unidades de Medida
  const unidades = [
    { clave: 'GR', nombre: 'Gramos', clave_sat: 'GRM' },
    { clave: 'ML', nombre: 'Mililitros', clave_sat: 'MLT' },
    { clave: 'PZA', nombre: 'Pieza', clave_sat: 'H87' },
    { clave: 'KG', nombre: 'Kilogramos', clave_sat: 'KGM' },
    { clave: 'L', nombre: 'Litros', clave_sat: 'LTR' },
  ];
  for (const u of unidades) {
    await prisma.ma_unidad_medida.create({ data: u });
  }

  // 7. Categorías
  const catInsumosBase = await prisma.ma_categoria.create({
    data: { nombre: 'Insumos Base', tipo: 'INSUMO' },
  });
  const catLacteos = await prisma.ma_categoria.create({
    data: { nombre: 'Lácteos y Bebidas', tipo: 'INSUMO' },
  });
  const catEmbalaje = await prisma.ma_categoria.create({
    data: { nombre: 'Desechables y Embalaje', tipo: 'INSUMO' },
  });
  const catBebidasCalientes = await prisma.ma_categoria.create({
    data: { nombre: 'Bebidas Calientes', tipo: 'PRODUCTO' },
  });
  const catBebidasFrias = await prisma.ma_categoria.create({
    data: { nombre: 'Bebidas Frías', tipo: 'PRODUCTO' },
  });
  const catReposteria = await prisma.ma_categoria.create({
    data: { nombre: 'Repostería', tipo: 'PRODUCTO' },
  });

  // 8. Insumos (Materia Prima)
  const insumoCafe = await prisma.ma_insumo.create({
    data: {
      codigo_barras: '75010001001',
      nombre: 'Grano de Café Espresso Mezcla House',
      cve_categoria: catInsumosBase.clave,
      cve_unidad: 'GR',
      costo_unitario: 0.35, // $0.35 por gramo ($350/kg)
      stock_actual: 5000.0,
      stock_minimo: 1000.0,
    },
  });

  const insumoLeche = await prisma.ma_insumo.create({
    data: {
      codigo_barras: '75010001002',
      nombre: 'Leche Entera de Vaca',
      cve_categoria: catLacteos.clave,
      cve_unidad: 'ML',
      costo_unitario: 0.025, // $0.025 por ml ($25/L)
      stock_actual: 20000.0,
      stock_minimo: 5000.0,
    },
  });

  const insumoVaso16 = await prisma.ma_insumo.create({
    data: {
      codigo_barras: '75010001003',
      nombre: 'Vaso Térmico 16oz',
      cve_categoria: catEmbalaje.clave,
      cve_unidad: 'PZA',
      costo_unitario: 2.50,
      stock_actual: 500.0,
      stock_minimo: 100.0,
    },
  });

  const insumoTapa16 = await prisma.ma_insumo.create({
    data: {
      codigo_barras: '75010001004',
      nombre: 'Tapa Plástica Vaso 16oz',
      cve_categoria: catEmbalaje.clave,
      cve_unidad: 'PZA',
      costo_unitario: 0.80,
      stock_actual: 500.0,
      stock_minimo: 100.0,
    },
  });

  console.log('✅ Insumos creados.');

  // 9. Productos Terminados (POS)
  const prodCappuccino = await prisma.ma_producto.create({
    data: {
      codigo: 'BEB-001',
      nombre: 'Cappuccino 16oz',
      descripcion: 'Espresso doble con leche cremada y ligera capa de espuma',
      cve_categoria: catBebidasCalientes.clave,
      cve_unidad: 'PZA',
      precio_base: 15.80, // Costo aprox de receta
      precio_venta: 65.00,
      aplica_receta: true,
      clave_sat: '90101700',
      unidad_sat: 'H87',
      status: true,
    },
  });

  const prodAmericano = await prisma.ma_producto.create({
    data: {
      codigo: 'BEB-002',
      nombre: 'Café Americano 16oz',
      descripcion: 'Espresso doble rebajado en agua caliente',
      cve_categoria: catBebidasCalientes.clave,
      cve_unidad: 'PZA',
      precio_base: 9.60,
      precio_venta: 45.00,
      aplica_receta: true,
      clave_sat: '90101700',
      unidad_sat: 'H87',
      status: true,
    },
  });

  const prodCroissant = await prisma.ma_producto.create({
    data: {
      codigo: 'PAN-001',
      nombre: 'Croissant de Mantequilla',
      descripcion: 'Hojaldre tradicional horneado por la mañana',
      cve_categoria: catReposteria.clave,
      cve_unidad: 'PZA',
      precio_base: 18.00,
      precio_venta: 42.00,
      aplica_receta: false, // Producto directo
      stock_directo: 30.0,
      clave_sat: '90101700',
      unidad_sat: 'H87',
      status: true,
    },
  });

  console.log('✅ Productos creados.');

  // 10. Recetas (de_receta)
  // Cappuccino 16oz = 18g café + 250ml leche + 1 vaso + 1 tapa
  await prisma.de_receta.create({
    data: { cve_producto: prodCappuccino.clave, cve_insumo: insumoCafe.clave, cantidad_insumo: 18.0 },
  });
  await prisma.de_receta.create({
    data: { cve_producto: prodCappuccino.clave, cve_insumo: insumoLeche.clave, cantidad_insumo: 250.0 },
  });
  await prisma.de_receta.create({
    data: { cve_producto: prodCappuccino.clave, cve_insumo: insumoVaso16.clave, cantidad_insumo: 1.0 },
  });
  await prisma.de_receta.create({
    data: { cve_producto: prodCappuccino.clave, cve_insumo: insumoTapa16.clave, cantidad_insumo: 1.0 },
  });

  // Café Americano 16oz = 18g café + 1 vaso + 1 tapa
  await prisma.de_receta.create({
    data: { cve_producto: prodAmericano.clave, cve_insumo: insumoCafe.clave, cantidad_insumo: 18.0 },
  });
  await prisma.de_receta.create({
    data: { cve_producto: prodAmericano.clave, cve_insumo: insumoVaso16.clave, cantidad_insumo: 1.0 },
  });
  await prisma.de_receta.create({
    data: { cve_producto: prodAmericano.clave, cve_insumo: insumoTapa16.clave, cantidad_insumo: 1.0 },
  });

  console.log('✅ Recetas asociadas.');

  // 11. Almacenes
  await prisma.ma_almacen.create({
    data: {
      cve_sucursal: sucursal.clave,
      codigo: 'ALM-BAR',
      nombre: 'Barra Principal',
      tipo: 'BARRA',
      status: true,
    },
  });
  await prisma.ma_almacen.create({
    data: {
      cve_sucursal: sucursal.clave,
      codigo: 'ALM-BOD',
      nombre: 'Bodega General',
      tipo: 'GENERAL',
      status: true,
    },
  });

  // 12. Cliente Demo para Facturación
  await prisma.ma_cliente.create({
    data: {
      rfc: 'XAXX010101000',
      razon_social: 'Público en General',
      regimen_fiscal: '616',
      codigo_postal: '06000',
      email: 'facturacion@lotuscafeteria.com',
      uso_cfdi_predet: 'S01',
    },
  });

  // 13. Categorías de Gastos / Viáticos (Fase 2)
  await prisma.ma_catvj.create({
    data: { nombre: 'Alimentos y Bebidas', icono: 'utensils', color: '#EF4444' },
  });
  await prisma.ma_catvj.create({
    data: { nombre: 'Transporte y Combustible', icono: 'car', color: '#3B82F6' },
  });
  await prisma.ma_catvj.create({
    data: { nombre: 'Compras de Insumos Urgentes', icono: 'shopping-cart', color: '#10B981' },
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
