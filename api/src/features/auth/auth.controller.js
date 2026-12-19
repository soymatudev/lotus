const Logger = require('../../shared/utils/Logger');
const authService = require('./auth.service');

exports.getAllUsers = async (req, res) => {
    try {
        const users = await authService.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        Logger.error(`Error retrieving all users: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.getAllUsersWithPermissions = async (req, res) => {
    try {
        const users = await authService.getAllUsersWithPermissions();
        res.status(200).json(users);
    } catch (error) {
        Logger.error(`Error retrieving users with permissions: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.getUserById = async (req, res) => {
    const { cve } = req.params;
    try {
        const user = await authService.getUserById(cve);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json(user);
    } catch (error) {
        Logger.error(`Error retrieving user with ID ${cve}: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await authService.login(username, password);
        if (!user) return res.status(401).json({ message: 'Invalid username or password' });

        res.cookie('access_token', user.token, { httpOnly: true, secure: false, sameSite: 'Strict' })
            .status(200)
            .json({ message: 'Login successful', user });
    } catch (error) {
        Logger.error(`Error during login for user ${username}: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.register = async (req, res) => {
    const { userData, usuarioPermisoData, empresasIds } = req.body;
    try {
        const newUser = await authService.register(userData, usuarioPermisoData, empresasIds);
        res.status(201).json(newUser);
    } catch (error) {
        Logger.error(`Error during registration for user ${userData?.username}: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.profile = async (req, res, next) => {
    try {
        const cveEmpresa = req.query.cve_empresa || req.headers['x-empresa-id'] || null;
        const userProfile = await authService.profile(req.user.clave, cveEmpresa);

        if (userProfile === null) {
            return res.status(404).json({ message: 'User profile data not found' });
        }

        res.status(200).json(userProfile);
    } catch (error) {
        Logger.error(`Error retrieving user profile for user with ID ${req.user.clave}: ${error.message}`);
        next(error);
    }
};

exports.logout = async (req, res) => {
    try {
        res.clearCookie('access_token', { httpOnly: true, secure: false, sameSite: 'Strict' });
        await authService.logout();
        res.status(200).json({ message: 'Logout successful' });
    } catch (error) {
        Logger.error(`Error during logout: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.updateUsuario = async (req, res) => {
    const { cve } = req.params;
    const { userData, usuarioPermisoData, empresasIds } = req.body;
    try {
        const updatedUser = await authService.updateUsuario(cve, userData, usuarioPermisoData, empresasIds);
        if (!updatedUser) return res.status(404).json({ message: 'User not found' });
        res.status(200).json(updatedUser);
    } catch (error) {
        Logger.error(`Error updating user ${cve}: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.deleteUsuario = async (req, res) => {
    const { cve } = req.params;
    try {
        const deleted = await authService.deleteUsuario(cve);
        if (!deleted) return res.status(404).json({ message: 'User not found' });
        res.status(200).json({ message: 'Usuario desactivado correctamente', user: deleted });
    } catch (error) {
        Logger.error(`Error deleting user ${cve}: ${error.message}`);
        res.status(500).json({ message: 'Internal server error' });
    }
};

exports.getUsuariosPaginados = async (req, res, next) => {
    try {
        const { page = 1, pageSize = 12, descri } = req.query;
        const pageInt = parseInt(page, 10);
        const pageSizeInt = parseInt(pageSize, 10);

        const result = await authService.getPaginated(pageInt, pageSizeInt, descri);
        res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};
