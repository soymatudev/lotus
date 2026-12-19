const inventariosService = require('./inventarios.service');
const asyncHandler = require('../../shared/utils/asyncHandler');

exports.getExistencias = asyncHandler(async (req, res) => {
    res.status(200).json(await inventariosService.getExistencias(req.query));
});

exports.getAlertasStock = asyncHandler(async (req, res) => {
    res.status(200).json(await inventariosService.getAlertasStock(req.query.cve_almacen));
});

exports.getKardex = asyncHandler(async (req, res) => {
    res.status(200).json(await inventariosService.getKardex(req.query));
});

exports.registrarMovimiento = asyncHandler(async (req, res) => {
    const mov = await inventariosService.registrarMovimiento(req.body, req.user.clave);
    res.status(201).json(mov);
});

exports.aplicarConteoFisico = asyncHandler(async (req, res) => {
    const resConteo = await inventariosService.aplicarConteoFisico(req.body, req.user.clave);
    res.status(201).json(resConteo);
});
