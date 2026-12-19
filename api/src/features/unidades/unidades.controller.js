const unidadesService = require('./unidades.service');
const asyncHandler = require('../../shared/utils/asyncHandler');

exports.getAll = asyncHandler(async (req, res) => {
    res.status(200).json(await unidadesService.getAll());
});

exports.create = asyncHandler(async (req, res) => {
    res.status(201).json(await unidadesService.create(req.body));
});

exports.update = asyncHandler(async (req, res) => {
    res.status(200).json(await unidadesService.update(req.params.cve, req.body));
});

exports.remove = asyncHandler(async (req, res) => {
    await unidadesService.remove(req.params.cve);
    res.status(200).json({ message: 'Unidad eliminada correctamente.' });
});
