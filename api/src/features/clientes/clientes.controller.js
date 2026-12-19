const clientesService = require('./clientes.service');
const asyncHandler = require('../../shared/utils/asyncHandler');

exports.getAll = asyncHandler(async (req, res) => {
    res.status(200).json(await clientesService.getAll(req.query.q || ''));
});

exports.getPaginated = asyncHandler(async (req, res) => {
    const { page = 1, pageSize = 20, term = '' } = req.query;
    res.status(200).json(await clientesService.getPaginated(parseInt(page, 10), parseInt(pageSize, 10), term));
});

exports.getById = asyncHandler(async (req, res) => {
    res.status(200).json(await clientesService.getById(req.params.cve));
});

exports.create = asyncHandler(async (req, res) => {
    res.status(201).json(await clientesService.create(req.body));
});

exports.update = asyncHandler(async (req, res) => {
    res.status(200).json(await clientesService.update(req.params.cve, req.body));
});

exports.remove = asyncHandler(async (req, res) => {
    await clientesService.remove(req.params.cve);
    res.status(200).json({ message: 'Cliente desactivado correctamente.' });
});

exports.registrarAbono = asyncHandler(async (req, res) => {
    const result = await clientesService.registrarAbono({
        cveCliente: req.params.cve,
        monto: req.body.monto,
        referencia: req.body.referencia,
        cveUsuario: req.user?.clave,
    });
    res.status(201).json(result);
});
