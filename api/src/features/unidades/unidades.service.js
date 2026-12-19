const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError } = require('../../shared/utils/CustomError');

exports.getAll = async () => prisma.ma_unidad_medida.findMany({ orderBy: { clave: 'asc' } });

exports.create = async (data) => prisma.ma_unidad_medida.create({ data });

exports.update = async (cve, data) => {
    const clave = cve.toUpperCase();
    const exists = await prisma.ma_unidad_medida.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Unidad ${cve} no encontrada.`);
    return prisma.ma_unidad_medida.update({ where: { clave }, data });
};

exports.remove = async (cve) => {
    const clave = cve.toUpperCase();
    const exists = await prisma.ma_unidad_medida.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Unidad ${cve} no encontrada.`);
    return prisma.ma_unidad_medida.delete({ where: { clave } });
};
