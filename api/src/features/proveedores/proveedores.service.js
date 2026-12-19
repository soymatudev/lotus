const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError, BadRequestError } = require('../../shared/utils/CustomError');

const parseId = (cve) => {
    const id = parseInt(cve, 10);
    if (isNaN(id)) throw new BadRequestError('La clave del proveedor debe ser numérica.');
    return id;
};

exports.getAll = async () => {
    return prisma.ma_proveedor.findMany({
        where: { status: true },
        orderBy: { razon_social: 'asc' },
    });
};

exports.getPaginated = async (page = 1, pageSize = 20, term = '') => {
    const skip = (page - 1) * pageSize;
    const take = parseInt(pageSize, 10);
    const where = term
        ? {
              OR: [
                  { razon_social: { contains: term, mode: 'insensitive' } },
                  { nombre_comercial: { contains: term, mode: 'insensitive' } },
                  { rfc: { contains: term, mode: 'insensitive' } },
                  { codigo: { contains: term, mode: 'insensitive' } },
              ],
          }
        : {};

    const [total, proveedores] = await prisma.$transaction([
        prisma.ma_proveedor.count({ where }),
        prisma.ma_proveedor.findMany({
            where,
            skip,
            take,
            orderBy: { razon_social: 'asc' },
        }),
    ]);

    return {
        proveedores,
        pagination: { total, totalPages: Math.ceil(total / take), currentPage: page, pageSize: take },
    };
};

exports.getById = async (cve) => {
    const proveedor = await prisma.ma_proveedor.findUnique({
        where: { clave: parseId(cve) },
        include: { productos: { include: { producto: true } } },
    });
    if (!proveedor) throw new NotFoundError(`Proveedor ${cve} no encontrado.`);
    return proveedor;
};

exports.create = async (data) => prisma.ma_proveedor.create({ data });

exports.update = async (cve, data) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_proveedor.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Proveedor ${cve} no encontrado.`);
    return prisma.ma_proveedor.update({ where: { clave }, data });
};

exports.remove = async (cve) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_proveedor.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Proveedor ${cve} no encontrado.`);
    return prisma.ma_proveedor.update({ where: { clave }, data: { status: false } });
};
