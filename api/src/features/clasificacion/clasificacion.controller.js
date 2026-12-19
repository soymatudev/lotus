const clasificacionService = require('./clasificacion.service');
const asyncHandler = require('../../shared/utils/asyncHandler');

exports.getArbol = asyncHandler(async (req, res) => {
    const includeInactive = req.query.all === 'true';
    const data = await clasificacionService.getArbolClasificacion(includeInactive);
    res.status(200).json(data);
});

exports.getDepartamentos = asyncHandler(async (req, res) => {
    res.status(200).json(await clasificacionService.getDepartamentos());
});

exports.createDepartamento = asyncHandler(async (req, res) => {
    res.status(201).json(await clasificacionService.createDepartamento(req.body));
});

exports.updateDepartamento = asyncHandler(async (req, res) => {
    res.status(200).json(await clasificacionService.updateDepartamento(req.params.cve, req.body));
});

exports.deleteDepartamento = asyncHandler(async (req, res) => {
    await clasificacionService.deleteDepartamento(req.params.cve);
    res.status(200).json({ message: 'Departamento desactivado correctamente.' });
});

exports.getFamilias = asyncHandler(async (req, res) => {
    res.status(200).json(await clasificacionService.getFamilias(req.query.cve_departamento));
});

exports.createFamilia = asyncHandler(async (req, res) => {
    res.status(201).json(await clasificacionService.createFamilia(req.body));
});

exports.updateFamilia = asyncHandler(async (req, res) => {
    res.status(200).json(await clasificacionService.updateFamilia(req.params.cve, req.body));
});

exports.deleteFamilia = asyncHandler(async (req, res) => {
    await clasificacionService.deleteFamilia(req.params.cve);
    res.status(200).json({ message: 'Familia desactivada correctamente.' });
});

exports.getLineas = asyncHandler(async (req, res) => {
    res.status(200).json(await clasificacionService.getLineas(req.query.cve_familia));
});

exports.createLinea = asyncHandler(async (req, res) => {
    res.status(201).json(await clasificacionService.createLinea(req.body));
});

exports.updateLinea = asyncHandler(async (req, res) => {
    res.status(200).json(await clasificacionService.updateLinea(req.params.cve, req.body));
});

exports.deleteLinea = asyncHandler(async (req, res) => {
    await clasificacionService.deleteLinea(req.params.cve);
    res.status(200).json({ message: 'Línea desactivada correctamente.' });
});
