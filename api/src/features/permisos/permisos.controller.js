const permisosService = require('./permisos.service');
const asyncHandler = require('../../shared/utils/asyncHandler');

exports.getPlantillas = asyncHandler(async (req, res) => {
    const plantillas = permisosService.getPlantillas();
    res.status(200).json(plantillas);
});

exports.getPermisosByUsuario = asyncHandler(async (req, res) => {
    const { cveUsuario } = req.params;
    const { cve_empresa } = req.query;
    const data = await permisosService.getPermisosByUsuario(cveUsuario, cve_empresa);
    res.status(200).json(data);
});

exports.syncPermisosUsuarioEmpresa = asyncHandler(async (req, res) => {
    const { cveUsuario, cveEmpresa } = req.params;
    const { permisos } = req.body;
    const updated = await permisosService.syncPermisosUsuarioEmpresa({
        cveUsuario,
        cveEmpresa,
        permisos,
    });
    res.status(200).json({ message: 'Permisos actualizados correctamente.', permisos: updated });
});

exports.aplicarPlantilla = asyncHandler(async (req, res) => {
    const { cve_usuario, cve_empresa, plantilla } = req.body;
    const updated = await permisosService.aplicarPlantilla({
        cveUsuario: cve_usuario,
        cveEmpresa: cve_empresa,
        plantilla,
    });
    res.status(200).json({ message: `Plantilla ${plantilla} aplicada.`, permisos: updated });
});
