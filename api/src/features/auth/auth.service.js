const Logger = require('../../shared/utils/Logger');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { prisma } = require('../../shared/config/prismaClient');
require('dotenv').config();

const formatUser = (u) => ({
    ...u,
    hash_password: undefined,
    descri: u.nombre_completo || u.username,
    usuario_permiso: u.permisos || [],
});

exports.getAllUsers = async () => {
    const users = await prisma.ma_usuario.findMany({
        orderBy: { clave: 'asc' },
    });
    return users.map(formatUser);
};

exports.getAllUsersWithPermissions = async () => {
    const users = await prisma.ma_usuario.findMany({
        include: {
            permisos: { include: { modulo: true } },
            empresas_acceso: { include: { empresa: true } },
        },
        orderBy: { clave: 'asc' },
    });
    return users.map(formatUser);
};

exports.getPaginated = async (page = 1, pageSize = 12, descri = '') => {
    const skip = (page - 1) * pageSize;
    const take = pageSize;

    const where = descri
        ? {
              OR: [
                  { nombre_completo: { contains: descri, mode: 'insensitive' } },
                  { username: { contains: descri, mode: 'insensitive' } },
              ],
          }
        : {};

    const [total, usuarios] = await prisma.$transaction([
        prisma.ma_usuario.count({ where }),
        prisma.ma_usuario.findMany({
            where,
            include: {
                permisos: { include: { modulo: true } },
                empresas_acceso: {
                    where: { status: true },
                    include: { empresa: true },
                },
            },
            skip,
            take,
            orderBy: { clave: 'asc' },
        }),
    ]);

    const totalPages = Math.ceil(total / pageSize);

    return {
        usuarios: usuarios.map(formatUser),
        pagination: {
            total,
            totalPages,
            currentPage: page,
            pageSize,
        },
    };
};

exports.getUserById = async (cve) => {
    const user = await prisma.ma_usuario.findUnique({
        where: { clave: parseInt(cve, 10) },
        include: {
            permisos: { include: { modulo: true } },
            empresas_acceso: {
                where: { status: true },
                include: { empresa: true },
            },
        },
    });
    if (!user) return null;
    return formatUser(user);
};

exports.login = async (username, password) => {
    const user = await prisma.ma_usuario.findFirst({
        where: { username, status: true },
    });

    if (!user) {
        Logger.info(`Authentication failed for user: ${username}`);
        return null;
    }

    const passwordMatch = await bcrypt.compare(password, user.hash_password);
    if (!passwordMatch) {
        Logger.info(`Authentication failed for user: ${username}`);
        return null;
    }

    user.hash_password = undefined;
    user.token = generateToken(user);
    Logger.info(`User authenticated: ${username}`);
    return user;
};

exports.profile = async (clave, cveEmpresaParam = null) => {
    const userId = parseInt(clave, 10);
    const userWithPerms = await prisma.ma_usuario.findUnique({
        where: { clave: userId },
        include: {
            empresas_acceso: {
                where: { status: true, empresa: { status: true } },
                orderBy: { cve_empresa: 'asc' },
            },
            permisos: {
                include: { modulo: true },
                orderBy: { cve_modulo: 'asc' },
            },
        },
    });

    if (!userWithPerms || !userWithPerms.status) {
        return null;
    }

    let empresaActivaId = cveEmpresaParam ? parseInt(cveEmpresaParam, 10) : null;
    if (!empresaActivaId || isNaN(empresaActivaId)) {
        empresaActivaId = userWithPerms.empresas_acceso[0]?.cve_empresa || null;
    }

    const permisosFiltrados = userWithPerms.permisos.filter((p) => {
        if (!p.puede_leer) return false;
        if (!empresaActivaId) return true;
        return p.cve_empresa === empresaActivaId || p.cve_empresa === null;
    });

    return permisosFiltrados.map((p) => ({
        clave: userWithPerms.clave,
        username: userWithPerms.username,
        descri: userWithPerms.nombre_completo || userWithPerms.username,
        cve_modulo: p.modulo.clave,
        modulo: p.modulo.descri,
        ruta: p.modulo.ruta,
        menu: p.modulo.menu,
        puede_leer: p.puede_leer,
        puede_escribir: p.puede_escribir,
        puede_eliminar: p.puede_eliminar,
        cve_empresa: p.cve_empresa ?? empresaActivaId,
    }));
};

exports.register = async (userData, usuarioPermisoData = [], empresasIds = []) => {
    const cleanUserData = {
        username: userData.username,
        nombre_completo: userData.nombre_completo ?? userData.descri ?? userData.username,
        hash_password: await getPasswordHash(userData.hash_password),
        status: userData.status !== undefined ? Boolean(userData.status) : true,
    };

    return prisma.$transaction(async (tx) => {
        const newUser = await tx.ma_usuario.create({ data: cleanUserData });

        const empresaSet = new Set(
            (empresasIds || []).map((id) => parseInt(id, 10)).filter((id) => !isNaN(id))
        );
        (usuarioPermisoData || []).forEach((p) => {
            if (p.cve_empresa) empresaSet.add(parseInt(p.cve_empresa, 10));
        });

        if (empresaSet.size > 0) {
            await tx.de_usuario_empresa.createMany({
                data: Array.from(empresaSet).map((cve_empresa) => ({
                    cve_usuario: newUser.clave,
                    cve_empresa,
                    status: true,
                })),
            });
        }

        const normalizedPerms = normalizePermissionsPayload(newUser.clave, usuarioPermisoData);
        if (normalizedPerms.length > 0) {
            await tx.de_permiso.createMany({ data: normalizedPerms });
        }

        return formatUser(newUser);
    });
};

exports.updateUsuario = async (cve, updateData = {}, usuarioPermisosData, empresasIds) => {
    const userId = parseInt(cve, 10);

    return prisma.$transaction(async (tx) => {
        const existing = await tx.ma_usuario.findUnique({ where: { clave: userId } });
        if (!existing) return null;

        const dataToUpdate = {};
        if (updateData.nombre_completo !== undefined || updateData.descri !== undefined) {
            dataToUpdate.nombre_completo = updateData.nombre_completo ?? updateData.descri;
        }
        if (updateData.status !== undefined) {
            dataToUpdate.status = Boolean(updateData.status);
        }
        if (updateData.hash_password) {
            dataToUpdate.hash_password = await getPasswordHash(updateData.hash_password);
        }

        const updatedUser = await tx.ma_usuario.update({
            where: { clave: userId },
            data: dataToUpdate,
        });

        if (Array.isArray(empresasIds)) {
            await tx.de_usuario_empresa.deleteMany({ where: { cve_usuario: userId } });
            const uniqueEmpresas = [...new Set(empresasIds.map((id) => parseInt(id, 10)).filter((id) => !isNaN(id)))];
            if (uniqueEmpresas.length > 0) {
                await tx.de_usuario_empresa.createMany({
                    data: uniqueEmpresas.map((cve_empresa) => ({
                        cve_usuario: userId,
                        cve_empresa,
                        status: true,
                    })),
                });
            }
        }

        if (Array.isArray(usuarioPermisosData)) {
            await tx.de_permiso.deleteMany({ where: { cve_usuario: userId } });
            const normalizedPerms = normalizePermissionsPayload(userId, usuarioPermisosData);
            if (normalizedPerms.length > 0) {
                await tx.de_permiso.createMany({ data: normalizedPerms });
            }
        }

        return formatUser(updatedUser);
    });
};

exports.deleteUsuario = async (cve) => {
    const userId = parseInt(cve, 10);
    const existing = await prisma.ma_usuario.findUnique({ where: { clave: userId } });
    if (!existing) return null;

    const updated = await prisma.ma_usuario.update({
        where: { clave: userId },
        data: { status: false },
    });
    return formatUser(updated);
};

exports.logout = async () => {
    Logger.info('User logout process initiated.');
};

const normalizePermissionsPayload = (cveUsuario, perms = []) => {
    return perms
        .filter((p) => p.cve_modulo && (p.puede_leer || p.puede_escribir || p.puede_eliminar))
        .map((p) => ({
            cve_usuario: cveUsuario,
            cve_modulo: parseInt(p.cve_modulo, 10),
            cve_empresa: p.cve_empresa ? parseInt(p.cve_empresa, 10) : null,
            puede_leer: Boolean(p.puede_leer || p.puede_escribir || p.puede_eliminar),
            puede_escribir: Boolean(p.puede_escribir),
            puede_eliminar: Boolean(p.puede_eliminar),
        }));
};

const getPasswordHash = async (plainPassword) => {
    const saltRounds = parseInt(process.env.HASH_ROUNDS, 10) || 10;
    return bcrypt.hash(plainPassword, saltRounds);
};

const generateToken = (user) => {
    return jwt.sign(
        {
            userId: user.clave,
            userCve: user.clave,
            descri: user.nombre_completo || user.username,
            username: user.username,
        },
        process.env.JWT_SECRET || 'secret_lotus_key',
        { expiresIn: '8h' }
    );
};
