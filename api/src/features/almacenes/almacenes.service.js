const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError, BadRequestError } = require('../../shared/utils/CustomError');

const formatAlmacen = (alm) => ({
    ...alm,
    descri: alm.nombre,
    domici: alm.domicilio,
});

const parseClave = (cve) => {
    const id = parseInt(cve, 10);
    if (isNaN(id)) {
        throw new BadRequestError('La clave del almacén debe ser numérica.');
    }
    return id;
};

exports.getAllAlmacenes = async () => {
    const almacenes = await prisma.ma_almacen.findMany({
        orderBy: { clave: 'asc' },
    });
    return almacenes.map(formatAlmacen);
};

exports.getAlmacenesByCve = async (cve) => {
    const clave = parseClave(cve);
    const almacen = await prisma.ma_almacen.findUnique({
        where: { clave },
    });
    if (!almacen) {
        throw new NotFoundError(`Almacén con clave ${cve} no encontrado`);
    }
    return formatAlmacen(almacen);
};

exports.updateAlmacen = async (cve, updateData) => {
    const clave = parseClave(cve);
    const existing = await prisma.ma_almacen.findUnique({ where: { clave } });
    if (!existing) {
        throw new NotFoundError(`Almacén con clave ${cve} no encontrado`);
    }

    const data = {};
    if (updateData.nombre !== undefined || updateData.descri !== undefined) {
        data.nombre = updateData.nombre ?? updateData.descri;
    }
    if (updateData.domicilio !== undefined || updateData.domici !== undefined) {
        data.domicilio = updateData.domicilio ?? updateData.domici;
    }
    if (updateData.codigo !== undefined) data.codigo = updateData.codigo;
    if (updateData.tipo !== undefined) data.tipo = updateData.tipo;
    if (updateData.cve_sucursal !== undefined) data.cve_sucursal = parseInt(updateData.cve_sucursal, 10);
    if (updateData.status !== undefined) data.status = Boolean(updateData.status);

    const result = await prisma.ma_almacen.update({
        where: { clave },
        data,
    });
    return formatAlmacen(result);
};

exports.setAlmacen = async (almacenData) => {
    let cveSucursal = almacenData.cve_sucursal ? parseInt(almacenData.cve_sucursal, 10) : null;
    if (!cveSucursal) {
        const defaultSucursal = await prisma.ma_sucursal.findFirst({ orderBy: { clave: 'asc' } });
        cveSucursal = defaultSucursal ? defaultSucursal.clave : 101;
    }

    const newAlmacen = await prisma.ma_almacen.create({
        data: {
            cve_sucursal: cveSucursal,
            codigo: almacenData.codigo || (typeof almacenData.clave === 'string' ? almacenData.clave : null),
            nombre: almacenData.nombre ?? almacenData.descri,
            domicilio: almacenData.domicilio ?? almacenData.domici ?? null,
            tipo: almacenData.tipo || 'PISO_VENTA',
            status: almacenData.status !== undefined ? Boolean(almacenData.status) : true,
        },
    });
    return formatAlmacen(newAlmacen);
};

exports.deleteAlmacen = async (cve) => {
    const clave = parseClave(cve);
    const existing = await prisma.ma_almacen.findUnique({ where: { clave } });
    if (!existing) {
        throw new NotFoundError(`Almacén con clave ${cve} no encontrado`);
    }

    const result = await prisma.ma_almacen.update({
        where: { clave },
        data: { status: false },
    });
    return formatAlmacen(result);
};

exports.getAlmacenesPaginados = async (page = 1, pageSize = 20, descri = '') => {
    const skip = (page - 1) * pageSize;
    const take = parseInt(pageSize, 10);

    const where = descri
        ? {
              OR: [
                  { nombre: { contains: descri, mode: 'insensitive' } },
                  { codigo: { contains: descri, mode: 'insensitive' } },
              ],
          }
        : {};

    const [total, almacenes] = await prisma.$transaction([
        prisma.ma_almacen.count({ where }),
        prisma.ma_almacen.findMany({
            where,
            skip,
            take,
            orderBy: { nombre: 'asc' },
        }),
    ]);

    const totalPages = Math.ceil(total / take);

    return {
        almacenes: almacenes.map(formatAlmacen),
        pagination: {
            total,
            totalPages,
            currentPage: page,
            pageSize: take,
        },
    };
};
