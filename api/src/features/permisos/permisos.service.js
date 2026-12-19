const { prisma } = require('../../shared/config/prismaClient');
const { BadRequestError, NotFoundError } = require('../../shared/utils/CustomError');

const PLANTILLAS = {
    SOLO_POS: {
        codigo: 'SOLO_POS',
        nombre: 'Cajero Solo POS',
        descripcion: 'Acceso únicamente a Punto de Venta, Turnos/Caja, Clientes y consulta de Productos.',
        reglas: [
            { ruta: '/ventas/pos', puede_leer: true, puede_escribir: true, puede_eliminar: false },
            { ruta: '/ventas/caja', puede_leer: true, puede_escribir: true, puede_eliminar: false },
            { ruta: '/ventas/clientes', puede_leer: true, puede_escribir: true, puede_eliminar: false },
            { ruta: '/inventarios/productos', puede_leer: true, puede_escribir: false, puede_eliminar: false },
        ],
    },
    SUPERVISOR_TIENDA: {
        codigo: 'SUPERVISOR_TIENDA',
        nombre: 'Supervisor POS + Inventarios',
        descripcion: 'Operación completa de POS, caja, productos, precios, existencias y reportes de venta.',
        reglas: [
            { ruta: '/ventas/pos', puede_leer: true, puede_escribir: true, puede_eliminar: true },
            { ruta: '/ventas/caja', puede_leer: true, puede_escribir: true, puede_eliminar: false },
            { ruta: '/ventas/reportes', puede_leer: true, puede_escribir: false, puede_eliminar: false },
            { ruta: '/ventas/clientes', puede_leer: true, puede_escribir: true, puede_eliminar: false },
            { ruta: '/ventas/facturacion', puede_leer: true, puede_escribir: true, puede_eliminar: false },
            { ruta: '/inventarios/productos', puede_leer: true, puede_escribir: true, puede_eliminar: false },
            { ruta: '/inventarios/marcas', puede_leer: true, puede_escribir: true, puede_eliminar: false },
            { ruta: '/inventarios/almacenes', puede_leer: true, puede_escribir: false, puede_eliminar: false },
            { ruta: '/inventarios/movimientos', puede_leer: true, puede_escribir: true, puede_eliminar: false },
            { ruta: '/inventarios/precios', puede_leer: true, puede_escribir: true, puede_eliminar: false },
        ],
    },
    ERP_COMPLETO: {
        codigo: 'ERP_COMPLETO',
        nombre: 'Administrador ERP Completo',
        descripcion: 'Acceso total a todos los módulos POS, ERP, terminales y seguridad en la empresa.',
        todas: true,
    },
};

exports.getPlantillas = () => Object.values(PLANTILLAS);

exports.getPermisosByUsuario = async (cveUsuario, cveEmpresa) => {
    const userId = parseInt(cveUsuario, 10);
    if (isNaN(userId)) {
        throw new BadRequestError('La clave de usuario debe ser numérica.');
    }

    const usuario = await prisma.ma_usuario.findUnique({
        where: { clave: userId },
        select: { clave: true, username: true, nombre_completo: true, status: true },
    });

    if (!usuario) {
        throw new NotFoundError(`Usuario ${cveUsuario} no encontrado.`);
    }

    const wherePermisos = { cve_usuario: userId };
    if (cveEmpresa !== undefined && cveEmpresa !== null && cveEmpresa !== '') {
        wherePermisos.cve_empresa = parseInt(cveEmpresa, 10);
    }

    const [empresasAsignadas, permisos, modulos] = await Promise.all([
        prisma.de_usuario_empresa.findMany({
            where: { cve_usuario: userId, status: true },
            include: { empresa: true },
            orderBy: { cve_empresa: 'asc' },
        }),
        prisma.de_permiso.findMany({
            where: wherePermisos,
            include: { modulo: true },
            orderBy: [{ cve_empresa: 'asc' }, { cve_modulo: 'asc' }],
        }),
        prisma.ma_modulo.findMany({ orderBy: { clave: 'asc' } }),
    ]);

    return {
        usuario,
        empresas: empresasAsignadas.map((ea) => ea.empresa),
        permisos,
        modulos,
    };
};

exports.syncPermisosUsuarioEmpresa = async ({ cveUsuario, cveEmpresa, permisos }) => {
    const userId = parseInt(cveUsuario, 10);
    const empresaId = parseInt(cveEmpresa, 10);

    if (isNaN(userId) || isNaN(empresaId)) {
        throw new BadRequestError('Usuario y empresa deben ser numéricos.');
    }

    const [usuario, empresa] = await Promise.all([
        prisma.ma_usuario.findUnique({ where: { clave: userId } }),
        prisma.ma_empresa.findUnique({ where: { clave: empresaId } }),
    ]);

    if (!usuario) throw new NotFoundError(`Usuario ${cveUsuario} no encontrado.`);
    if (!empresa) throw new NotFoundError(`Empresa ${cveEmpresa} no encontrada.`);

    return prisma.$transaction(async (tx) => {
        await tx.de_usuario_empresa.upsert({
            where: {
                cve_usuario_cve_empresa: { cve_usuario: userId, cve_empresa: empresaId },
            },
            update: { status: true },
            create: { cve_usuario: userId, cve_empresa: empresaId, status: true },
        });

        await tx.de_permiso.deleteMany({
            where: { cve_usuario: userId, cve_empresa: empresaId },
        });

        const validPermisos = (permisos || [])
            .filter((p) => p.puede_leer || p.puede_escribir || p.puede_eliminar)
            .map((p) => ({
                cve_usuario: userId,
                cve_empresa: empresaId,
                cve_modulo: parseInt(p.cve_modulo, 10),
                puede_leer: Boolean(p.puede_leer || p.puede_escribir || p.puede_eliminar),
                puede_escribir: Boolean(p.puede_escribir),
                puede_eliminar: Boolean(p.puede_eliminar),
            }));

        if (validPermisos.length > 0) {
            await tx.de_permiso.createMany({ data: validPermisos });
        }

        return tx.de_permiso.findMany({
            where: { cve_usuario: userId, cve_empresa: empresaId },
            include: { modulo: true },
            orderBy: { cve_modulo: 'asc' },
        });
    });
};

exports.aplicarPlantilla = async ({ cveUsuario, cveEmpresa, plantilla }) => {
    const config = PLANTILLAS[plantilla];
    if (!config) {
        throw new BadRequestError(`Plantilla desconocida: ${plantilla}`);
    }

    const modulos = await prisma.ma_modulo.findMany({ orderBy: { clave: 'asc' } });
    let permisos = [];

    if (config.todas) {
        permisos = modulos.map((m) => ({
            cve_modulo: m.clave,
            puede_leer: true,
            puede_escribir: true,
            puede_eliminar: true,
        }));
    } else {
        const mapReglas = new Map(config.reglas.map((r) => [r.ruta, r]));
        permisos = modulos
            .filter((m) => mapReglas.has(m.ruta))
            .map((m) => {
                const r = mapReglas.get(m.ruta);
                return {
                    cve_modulo: m.clave,
                    puede_leer: r.puede_leer,
                    puede_escribir: r.puede_escribir,
                    puede_eliminar: r.puede_eliminar,
                };
            });
    }

    return exports.syncPermisosUsuarioEmpresa({ cveUsuario, cveEmpresa, permisos });
};
