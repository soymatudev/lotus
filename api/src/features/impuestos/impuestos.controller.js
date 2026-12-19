const impuestosService = require('./impuestos.service');
const asyncHandler = require('../../shared/utils/asyncHandler');

exports.getAll = asyncHandler(async (req, res) => {
    res.status(200).json(await impuestosService.getAll());
});

exports.create = asyncHandler(async (req, res) => {
    res.status(201).json(await impuestosService.create(req.body));
});

exports.update = asyncHandler(async (req, res) => {
    res.status(200).json(await impuestosService.update(req.params.cve, req.body));
});

exports.remove = asyncHandler(async (req, res) => {
    await impuestosService.remove(req.params.cve);
    res.status(200).json({ message: 'Impuesto desactivado correctamente.' });
});
