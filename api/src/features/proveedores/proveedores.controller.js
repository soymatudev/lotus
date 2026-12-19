const proveedoresService = require('./proveedores.service');
const asyncHandler = require('../../shared/utils/asyncHandler');

exports.getAll = asyncHandler(async (req, res) => {
    res.status(200).json(await proveedoresService.getAll());
});

exports.getPaginated = asyncHandler(async (req, res) => {
    const { page = 1, pageSize = 20, term = '' } = req.query;
    res.status(200).json(await proveedoresService.getPaginated(parseInt(page, 10), parseInt(pageSize, 10), term));
});

exports.getById = asyncHandler(async (req, res) => {
    res.status(200).json(await proveedoresService.getById(req.params.cve));
});

exports.create = asyncHandler(async (req, res) => {
    res.status(201).json(await proveedoresService.create(req.body));
});

exports.update = asyncHandler(async (req, res) => {
    res.status(200).json(await proveedoresService.update(req.params.cve, req.body));
});

exports.remove = asyncHandler(async (req, res) => {
    await proveedoresService.remove(req.params.cve);
    res.status(200).json({ message: 'Proveedor desactivado correctamente.' });
});
