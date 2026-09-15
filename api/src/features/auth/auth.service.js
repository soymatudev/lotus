const Logger = require('../../shared/utils/Logger');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { prisma } = require('../../shared/config/prismaClient');
require('dotenv').config();

exports.getAllUsers = async () => {
    try {
        const users = await prisma.ma_usuario.findMany();
        Logger.info(`Retrieved all users: ${users.length} users found.`);
        return users;
    } catch (error) {
        Logger.error(`Error retrieving all users: ${error.message}`);
        throw new Error('Failed to retrieve users due to server error');
    }
}

exports.getAllUsersWithPermissions = async () => {
    try {
        const users = await prisma.ma_usuario.findMany({
            include: {
                permisos: {
                    include: { modulo: true }
                }
            }
        });
        Logger.info(`Retrieved all users with permissions: ${users.length} users found.`);
        return users;
    } catch (error) {
        Logger.error(`Error retrieving users with permissions: ${error.message}`);
        throw new Error('Failed to retrieve users with permissions due to server error');
    }
}

exports.getPaginated = async (page, pageSize, descri) => {
    const skip = (page - 1) * pageSize;
    const take = pageSize;

    const where = descri ? {
        OR: [
            {
                nombre_completo: {
                    contains: descri,
                    mode: 'insensitive',
                },
            },
            {
                username: {
                    contains: descri,
                    mode: 'insensitive',
                },
            },
        ],
    } : {};

    try {
        const [total, usuarios] = await prisma.$transaction([
            prisma.ma_usuario.count({ where }),
            prisma.ma_usuario.findMany({
                where,
                include: {
                    permisos: {
                        include: { modulo: true }
                    },
                },
                skip,
                take,
                orderBy: {
                    clave: 'asc',
                },
            }),
        ]);

        const totalPages = Math.ceil(total / pageSize);

        return {
            usuarios,
            pagination: {
                total,
                totalPages,
                currentPage: page,
                pageSize,
            },
        };
    } catch (error) {
        Logger.error(`Error retrieving paginated users: ${error.message}`);
        throw new Error('Failed to retrieve paginated users due to server error');
    }
};

exports.getUserById = async (cve) => {
    try {
        const user = await prisma.ma_usuario.findUnique({
            where: { clave: parseInt(cve) },
            include: {
                permisos: {
                    include: { modulo: true }
                }
            }
        });
        if (!user) {
            Logger.info(`User not found with ID: ${cve}`);
            return null;
        }
        Logger.info(`User retrieved with ID: ${cve}`);
        return user;
    } catch (error) {
        Logger.error(`Error retrieving user with ID ${cve}: ${error.message}`);
        throw new Error('Failed to retrieve user due to server error');
    }
}

exports.login = async (username, password) => {
    try {
        const user = await prisma.ma_usuario.findFirst({
            where: {
                username: username
            }
        });

        if (!user) {
            Logger.info(`Authentication failed for user: ${username}`);
            return null;
        }

        Logger.info(`User found: ${JSON.stringify(user)}`);
        const passwordMatch = await bcrypt.compare(password, user.hash_password);
        if (!passwordMatch) {
            Logger.info(`Authentication failed for user: ${username}`);
            return null;
        }

        user.hash_password = undefined;
        const token = generateToken(user);
        user.token = token;
        Logger.info(`User authenticated: ${username}`);
        return user;
    } catch (error) {
        Logger.error(`Error during authentication for user ${username}: ${error.message}`);
        throw new Error('Authentication failed due to server error');
    }
}

exports.profile = async (clave) => {
    try {
        const userWithPerms = await prisma.ma_usuario.findUnique({
            where: { clave: parseInt(clave) },
            include: {
                permisos: {
                    include: {
                        modulo: true
                    }
                }
            }
        });

        if (!userWithPerms) {
            Logger.info(`Profile not found for user ID: ${clave}`);
            return null;
        }

        const profileData = userWithPerms.permisos
            .filter(p => p.puede_leer)
            .map(p => ({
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
                cve_empresa: p.cve_empresa
            }));

        Logger.info(`Profile retrieved for user ID: ${clave}`);
        return profileData;
    } catch (error) {
        Logger.error(`Error fetching profile for user ID ${clave}: ${error.message}`);
        throw new Error('Failed to fetch profile due to server error');
    }
}

exports.register = async (userData, usuarioPermisoData) => {
    try {
        userData.hash_password = await getPasswordHash(userData.hash_password);
        const newUser = await setUser(userData);
        Logger.info(`New user registered: ${JSON.stringify(newUser)}`); 

        if (usuarioPermisoData && usuarioPermisoData.length > 0) {
            usuarioPermisoData.forEach(up => up.cve_usuario = newUser.clave);
            await setusuarioPermiso(usuarioPermisoData);
        }

        return newUser;
    } catch (error) {
        Logger.error(`Error during user registration for ${userData.username}: ${error.message}`);
        throw new Error('User registration failed due to server error');
    }
}

exports.updateUsuario = async (cve, updateData, usuarioPermisosData) => {
    try {
        const updatedUser = await updateUsuarioData(cve, updateData);
        if (!updatedUser) {
            Logger.info(`User not found for update: ${cve}`);
            return null;
        }
        Logger.info(`User data updated: ${cve}`);

        if (usuarioPermisosData && usuarioPermisosData.length > 0) {
            usuarioPermisosData.forEach(up => up.cve_usuario = parseInt(cve));
            const updatedPermisos = await updateUsuarioPermiso(cve, usuarioPermisosData);
            if (!updatedPermisos) {
                Logger.info(`User permissions not found for update: ${cve}`);
                return null;
            }
            Logger.info(`User permissions updated: ${cve}`);
        }
        return updatedUser;
    } catch (error) {
        Logger.error(`Error updating user ${cve}: ${error.message}`);
        throw new Error('User update failed due to server error');
    }
}

exports.logout = async () => {
    try {
        Logger.info(`User logout process initiated.`);
        return;
    } catch (error) {
        Logger.error(`Error during logout: ${error.message}`);
        throw new Error('Logout failed due to server error');
    }
}

const getPasswordHash = async (plainPassword) => {
    const saltRounds = parseInt(process.env.HASH_ROUNDS) || 10;
    const hash = await bcrypt.hash(plainPassword, saltRounds);
    return hash;
}

const setUser = async (userData) => {
    const newUser = await prisma.ma_usuario.create({
        data: userData
    });
    return newUser;
}

const setusuarioPermiso = async (usuarioPermisoData) => {
    const newUsuarioPermiso = await prisma.de_permiso.createMany({
        data: usuarioPermisoData
    });
    return newUsuarioPermiso;
}

const generateToken = (user) => {
    try {
        const token = jwt.sign(
            { userId: user.clave, userCve: user.clave, descri: user.nombre_completo || user.username, username: user.username },
            process.env.JWT_SECRET || 'secret_lotus_key',
            { expiresIn: '8h' }
        );
        return token;
    } catch (error) {
        Logger.error(`Error generating token for user ${user.username}: ${error.message}`);
        throw new Error('Token generation failed');
    }
}

const updateUsuarioData = async (cve, updateData) => {
    try {
        if(updateData.hash_password) {
            updateData.hash_password = await getPasswordHash(updateData.hash_password);
        }
        const result = await prisma.ma_usuario.update({
            where: { clave: parseInt(cve) },
            data: updateData
        });
        return result;
    } catch (error) {
        if (error.code === 'P2025') {
            Logger.info(`User not found for update: ${cve}`);
            return null;
        }
        Logger.error(`Error updating user ${cve}: ${error.message}`);
        throw new Error('User update failed due to server error');
    }
}

const updateUsuarioPermiso = async (cve, usuarioPermisosData) => {
    try {
        await prisma.de_permiso.deleteMany({
            where: { cve_usuario: parseInt(cve) }
        });
        const newUsuarioPermisos = await prisma.de_permiso.createMany({
            data: usuarioPermisosData
        });
        return newUsuarioPermisos;
    } catch (error) {
        Logger.error(`Error updating permissions for user ${cve}: ${error.message}`);
        throw new Error('User permission update failed due to server error');
    }
}