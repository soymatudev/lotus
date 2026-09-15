const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError, BadRequestError } = require('../../shared/utils/CustomError');

exports.getModulosPaginados = async (page = 1, pageSize = 20, term = '') => {
    const skip = (page - 1) * pageSize;
    const take = parseInt(pageSize, 10);

    const where = term ? {
        OR: [
            { descri: { contains: term, mode: 'insensitive' } },
            { menu: { contains: term, mode: 'insensitive' } },
            { ruta: { contains: term, mode: 'insensitive' } }
        ]
    } : {};

    const [total, modulos] = await prisma.$transaction([
        prisma.ma_modulo.count({ where }),
        prisma.ma_modulo.findMany({
            where,
            skip,
            take,
            orderBy: { clave: 'asc' },
            include: { permisos: true }
        }),
    ]);

    const totalPages = Math.ceil(total / take);

    return {
        modulos,
        pagination: {
            total,
            totalPages,
            currentPage: parseInt(page, 10),
            pageSize: take,
        },
    };
};

exports.getAllModulos = async () => {
    return prisma.ma_modulo.findMany({
        orderBy: { clave: 'asc' },
        include: { permisos: true }
    });
};

exports.createModulo = async (data) => {
    const { moduloData } = data;
    const { clave, descri, ruta, menu } = moduloData;

    return prisma.ma_modulo.create({
        data: { clave, descri, ruta, menu }
    });
};

exports.updateModulo = async (id, data) => {
    const moduloId = parseInt(id, 10);
    if (isNaN(moduloId)) {
        throw new BadRequestError('El ID del módulo debe ser un número.');
    }

    const { moduloData } = data;
    const { descri, ruta, menu } = moduloData;

    const moduleExists = await prisma.ma_modulo.findUnique({ where: { clave: moduloId } });
    if (!moduleExists) {
        throw new NotFoundError(`No se encontró módulo con la clave ${moduloId}`);
    }

    return prisma.ma_modulo.update({
        where: { clave: moduloId },
        data: { descri, ruta, menu }
    });
};

exports.deleteModulo = async (id) => {
    const moduloId = parseInt(id, 10);
    if (isNaN(moduloId)) {
        throw new BadRequestError('El ID del módulo debe ser un número.');
    }

    return prisma.$transaction(async (tx) => {
        const moduleExists = await tx.ma_modulo.findUnique({ where: { clave: moduloId } });
        if (!moduleExists) {
            throw new NotFoundError(`No se encontró módulo con la clave ${moduloId}`);
        }
        
        await tx.de_permiso.deleteMany({ where: { cve_modulo: moduloId } });
        await tx.ma_modulo.delete({ where: { clave: moduloId } });

        return { success: true };
    });
};