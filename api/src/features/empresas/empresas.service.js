const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError } = require('../../shared/utils/CustomError');

exports.getAllEmpresas = async () => {
    const empresas = await prisma.ma_empresa.findMany({
        where: { status: true },
        orderBy: { clave: 'asc' }
    });
    return empresas;
}

exports.getUserEmpresas = async (userId) => {
    const userEmpresas = await prisma.de_usuario_empresa.findMany({
        where: {
            cve_usuario: parseInt(userId),
            status: true,
            empresa: { status: true }
        },
        include: {
            empresa: true
        }
    });

    return userEmpresas.map(ue => ue.empresa);
};

exports.getEmpresasPaginadas = async (page = 1, pageSize = 10, nombre = '') => {
    const skip = (page - 1) * pageSize;
    const take = parseInt(pageSize, 10);

    const where = nombre ? {
        OR: [
            { nombre_corto: { contains: nombre, mode: 'insensitive' } },
            { razon_social: { contains: nombre, mode: 'insensitive' } }
        ]
    } : {};

    const [total, empresas] = await prisma.$transaction([
        prisma.ma_empresa.count({ where }),
        prisma.ma_empresa.findMany({
            where,
            skip,
            take,
            orderBy: { clave: 'asc' },
            include: {
                usuarios_acceso: {
                    include: {
                        usuario: {
                            select: { clave: true, username: true, nombre_completo: true }
                        }
                    }
                }
            }
        }),
    ]);

    const totalPages = Math.ceil(total / take);

    return {
        empresas,
        pagination: {
            total,
            totalPages,
            currentPage: parseInt(page, 10),
            pageSize: take,
        },
    };
};

exports.getEmpresaByCve = async (cve) => {
    const empresa = await prisma.ma_empresa.findUnique({
        where: { clave: parseInt(cve) },
        include: {
            usuarios_acceso: {
                include: {
                    usuario: {
                        select: { clave: true, username: true, nombre_completo: true }
                    }
                }
            }
        }
    });
    if (!empresa) {
        throw new NotFoundError(`No se encontró empresa con la clave ${cve}`);
    }
    return empresa;
}

exports.setEmpresa = async (empresaData) => {
    const { usuarios_ids, ...data } = empresaData;
    const newEmpresa = await prisma.ma_empresa.create({
        data
    });

    if (usuarios_ids && usuarios_ids.length > 0) {
        const assignments = usuarios_ids.map(uid => ({
            cve_usuario: parseInt(uid),
            cve_empresa: newEmpresa.clave,
            status: true
        }));
        await prisma.de_usuario_empresa.createMany({ data: assignments });
    }

    return newEmpresa;
}

exports.updateEmpresa = async (cve, updateData) => {
    const empresaId = parseInt(cve);
    const { usuarios_ids, ...data } = updateData;
    
    const result = await prisma.ma_empresa.update({
        where: { clave: empresaId },
        data
    });

    if (usuarios_ids !== undefined) {
        await prisma.de_usuario_empresa.deleteMany({ where: { cve_empresa: empresaId } });
        if (usuarios_ids.length > 0) {
            const assignments = usuarios_ids.map(uid => ({
                cve_usuario: parseInt(uid),
                cve_empresa: empresaId,
                status: true
            }));
            await prisma.de_usuario_empresa.createMany({ data: assignments });
        }
    }

    return result;
}

exports.deleteEmpresa = async (cve) => {
    const result = await prisma.ma_empresa.update({
        where: { clave: parseInt(cve) },
        data: { status: false }
    });
    return result;
}