const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError, BadRequestError } = require('../../shared/utils/CustomError');

exports.getAll = async () => {
    return prisma.ma_impuesto.findMany({ orderBy: { clave: 'asc' } });
};

exports.create = async (data) => {
    return prisma.ma_impuesto.create({ data });
};

exports.update = async (cve, data) => {
    const clave = parseInt(cve, 10);
    if (isNaN(clave)) throw new BadRequestError('La clave del impuesto debe ser numérica.');
    const exists = await prisma.ma_impuesto.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Impuesto ${cve} no encontrado.`);
    return prisma.ma_impuesto.update({ where: { clave }, data });
};

exports.remove = async (cve) => {
    const clave = parseInt(cve, 10);
    if (isNaN(clave)) throw new BadRequestError('La clave del impuesto debe ser numérica.');
    const exists = await prisma.ma_impuesto.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Impuesto ${cve} no encontrado.`);
    return prisma.ma_impuesto.update({ where: { clave }, data: { status: false } });
};
