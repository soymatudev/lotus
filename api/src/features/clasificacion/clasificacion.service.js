const { prisma } = require('../../shared/config/prismaClient');
const { NotFoundError, BadRequestError } = require('../../shared/utils/CustomError');

const parseId = (val, label = 'clave') => {
    const id = parseInt(val, 10);
    if (isNaN(id)) throw new BadRequestError(`El parámetro ${label} debe ser numérico.`);
    return id;
};

exports.getArbolClasificacion = async (includeInactive = false) => {
    const where = includeInactive ? {} : { status: true };
    return prisma.ma_departamento.findMany({
        where,
        orderBy: { nombre: 'asc' },
        include: {
            familias: {
                where,
                orderBy: { nombre: 'asc' },
                include: {
                    lineas: {
                        where,
                        orderBy: { nombre: 'asc' },
                    },
                },
            },
        },
    });
};

// --- Departamentos ---
exports.getDepartamentos = async () => prisma.ma_departamento.findMany({ orderBy: { nombre: 'asc' } });

exports.createDepartamento = async (data) => prisma.ma_departamento.create({ data });

exports.updateDepartamento = async (cve, data) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_departamento.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Departamento ${cve} no encontrado.`);
    return prisma.ma_departamento.update({ where: { clave }, data });
};

exports.deleteDepartamento = async (cve) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_departamento.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Departamento ${cve} no encontrado.`);
    return prisma.ma_departamento.update({ where: { clave }, data: { status: false } });
};

// --- Familias ---
exports.getFamilias = async (cveDepartamento) => {
    const where = cveDepartamento ? { cve_departamento: parseId(cveDepartamento, 'cve_departamento') } : {};
    return prisma.ma_familia.findMany({
        where,
        include: { departamento: true },
        orderBy: { nombre: 'asc' },
    });
};

exports.createFamilia = async (data) => prisma.ma_familia.create({ data });

exports.updateFamilia = async (cve, data) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_familia.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Familia ${cve} no encontrada.`);
    return prisma.ma_familia.update({ where: { clave }, data });
};

exports.deleteFamilia = async (cve) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_familia.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Familia ${cve} no encontrada.`);
    return prisma.ma_familia.update({ where: { clave }, data: { status: false } });
};

// --- Líneas ---
exports.getLineas = async (cveFamilia) => {
    const where = cveFamilia ? { cve_familia: parseId(cveFamilia, 'cve_familia') } : {};
    return prisma.ma_linea.findMany({
        where,
        include: { familia: { include: { departamento: true } } },
        orderBy: { nombre: 'asc' },
    });
};

exports.createLinea = async (data) => prisma.ma_linea.create({ data });

exports.updateLinea = async (cve, data) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_linea.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Línea ${cve} no encontrada.`);
    return prisma.ma_linea.update({ where: { clave }, data });
};

exports.deleteLinea = async (cve) => {
    const clave = parseId(cve);
    const exists = await prisma.ma_linea.findUnique({ where: { clave } });
    if (!exists) throw new NotFoundError(`Línea ${cve} no encontrada.`);
    return prisma.ma_linea.update({ where: { clave }, data: { status: false } });
};
