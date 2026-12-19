const { prisma } = require('../config/prismaClient');
const Logger = require('../utils/Logger');

/**
 * Resuelve el ID de empresa activa a partir de header `x-empresa-id`, query `cve_empresa`
 * o la primera empresa asignada al usuario.
 */
const resolveEmpresaId = async (req) => {
    const rawHeader = req.headers['x-empresa-id'] || req.query.cve_empresa;
    if (rawHeader !== undefined && rawHeader !== null && rawHeader !== '') {
        const parsed = parseInt(rawHeader, 10);
        if (!isNaN(parsed)) return parsed;
    }

    if (req.user?.clave) {
        const asignacion = await prisma.de_usuario_empresa.findFirst({
            where: { cve_usuario: req.user.clave, status: true },
            orderBy: { cve_empresa: 'asc' },
        });
        if (asignacion) return asignacion.cve_empresa;
    }

    return null;
};

/**
 * Middleware factory para validar permisos granulares por usuario, módulo y empresa.
 * @param {string|string[]} rutasModulo - Ruta(s) registrada(s) en ma_modulo (ej. '/inventarios/productos')
 * @param {'puede_leer'|'puede_escribir'|'puede_eliminar'} accion - Acción requerida
 */
const requirePermission = (rutasModulo, accion = 'puede_leer') => {
    const rutas = Array.isArray(rutasModulo) ? rutasModulo : [rutasModulo];

    return async (req, res, next) => {
        try {
            if (!req.user?.clave) {
                return res.status(401).json({ message: 'No autorizado: sesión no válida.' });
            }

            const cveEmpresa = await resolveEmpresaId(req);
            req.empresaId = cveEmpresa;

            // Verificar que el usuario tenga acceso a la empresa si se especificó una
            if (cveEmpresa) {
                const accesoEmpresa = await prisma.de_usuario_empresa.findFirst({
                    where: {
                        cve_usuario: req.user.clave,
                        cve_empresa: cveEmpresa,
                        status: true,
                    },
                });
                if (!accesoEmpresa) {
                    return res.status(403).json({
                        message: 'Acceso denegado: no tienes acceso autorizado a la empresa seleccionada.',
                    });
                }
            }

            const permiso = await prisma.de_permiso.findFirst({
                where: {
                    cve_usuario: req.user.clave,
                    ...(cveEmpresa ? { OR: [{ cve_empresa: cveEmpresa }, { cve_empresa: null }] } : {}),
                    modulo: {
                        ruta: { in: rutas },
                    },
                    [accion]: true,
                },
                include: {
                    modulo: true,
                },
            });

            if (!permiso) {
                return res.status(403).json({
                    message: `Acceso denegado: no cuentas con permiso (${accion}) para este módulo.`,
                });
            }

            req.permiso = permiso;
            next();
        } catch (error) {
            Logger.error(`Error verificando permisos: ${error.message}`);
            next(error);
        }
    };
};

module.exports = {
    resolveEmpresaId,
    requirePermission,
};
