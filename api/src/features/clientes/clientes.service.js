const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError, BadRequestError } = require('../../shared/utils/CustomError');

const parseId = (cve) => {
    const id = parseInt(cve, 10);
    if (isNaN(id)) throw new BadRequestError('La clave del cliente debe ser numérica.');
    return id;
};

exports.getAll = async (term = '') => {
    const where = {
        status: true,
        ...(term
            ? {
                  OR: [
                      { razon_social: { contains: term, mode: 'insensitive' } },
                      { nombre_comercial: { contains: term, mode: 'insensitive' } },
                      { rfc: { contains: term, mode: 'insensitive' } },
                      { codigo: { contains: term, mode: 'insensitive' } },
                  ],
              }
            : {}),
    };

    return prisma.ma_cliente.findMany({
        where,
        include: { lista_precio: true },
        orderBy: { razon_social: 'asc' },
        take: 100,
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

    const [total, clientes] = await prisma.$transaction([
        prisma.ma_cliente.count({ where }),
        prisma.ma_cliente.findMany({
            where,
            include: { lista_precio: true },
            skip,
            take,
            orderBy: { clave: 'asc' },
        }),
    ]);

    return {
        clientes,
        pagination: { total, totalPages: Math.ceil(total / take), currentPage: page, pageSize: take },
    };
};

exports.getById = async (cve) => {
    const cliente = await prisma.ma_cliente.findUnique({
        where: { clave: parseId(cve) },
        include: {
            lista_precio: true,
            movimientos: {
                orderBy: { fecha_hora: 'desc' },
                take: 50,
            },
        },
    });
    if (!cliente) throw new NotFoundError(`Cliente ${cve} no encontrado.`);
    return cliente;
};

exports.create = async (data) => {
    return prisma.ma_cliente.create({
        data,
        include: { lista_precio: true },
    });
};

exports.update = async (cve, data) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_cliente.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Cliente ${cve} no encontrado.`);
    return prisma.ma_cliente.update({
        where: { clave },
        data,
        include: { lista_precio: true },
    });
};

exports.remove = async (cve) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_cliente.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Cliente ${cve} no encontrado.`);
    return prisma.ma_cliente.update({ where: { clave }, data: { status: false } });
};

exports.registrarAbono = async ({ cveCliente, monto, referencia, cveUsuario }) => {
    const clave = parseId(cveCliente);
    const montoNum = Number(monto);
    if (!montoNum || montoNum <= 0) {
        throw new BadRequestError('El monto del abono debe ser mayor a cero.');
    }

    return prisma.$transaction(async (tx) => {
        const cliente = await tx.ma_cliente.findUnique({ where: { clave } });
        if (!cliente) throw new NotFoundError(`Cliente ${cveCliente} no encontrado.`);

        const saldoAnterior = Number(cliente.saldo_actual);
        if (montoNum > saldoAnterior) {
            throw new BadRequestError(`El abono ($${montoNum}) supera el saldo actual ($${saldoAnterior}).`);
        }

        const saldoNuevo = Number((saldoAnterior - montoNum).toFixed(2));

        const [updatedCliente, movimiento] = await Promise.all([
            tx.ma_cliente.update({
                where: { clave },
                data: { saldo_actual: saldoNuevo },
            }),
            tx.de_cliente_movimiento.create({
                data: {
                    cve_cliente: clave,
                    tipo_movimiento: 'ABONO',
                    monto: montoNum,
                    saldo_anterior: saldoAnterior,
                    saldo_nuevo: saldoNuevo,
                    referencia: referencia || 'Abono en caja/sistema',
                    cve_usuario: cveUsuario || null,
                },
            }),
        ]);

        return { cliente: updatedCliente, movimiento };
    });
};
