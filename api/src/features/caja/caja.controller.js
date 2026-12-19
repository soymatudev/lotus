const cajaService = require('./caja.service');
const asyncHandler = require('../../shared/utils/asyncHandler');

exports.getCajas = asyncHandler(async (req, res) => {
    res.status(200).json(await cajaService.getCajas(req.query.cve_sucursal));
});

exports.createCaja = asyncHandler(async (req, res) => {
    res.status(201).json(await cajaService.createCaja(req.body));
});

exports.updateCaja = asyncHandler(async (req, res) => {
    res.status(200).json(await cajaService.updateCaja(req.params.cve, req.body));
});

exports.getDenominaciones = asyncHandler(async (req, res) => {
    res.status(200).json(await cajaService.getDenominaciones());
});

exports.getTurnoActivo = asyncHandler(async (req, res) => {
    const turno = await cajaService.getTurnoActivo({
        cve_caja: req.query.cve_caja,
        cve_usuario: req.query.cve_usuario || req.user?.clave,
    });
    res.status(200).json(turno);
});

exports.abrirTurno = asyncHandler(async (req, res) => {
    const turno = await cajaService.abrirTurno(req.body, req.user.clave);
    res.status(201).json(turno);
});

exports.registrarMovimiento = asyncHandler(async (req, res) => {
    const result = await cajaService.registrarMovimientoCaja(req.params.cve, req.body, req.user.clave);
    res.status(201).json(result);
});

exports.getCorteX = asyncHandler(async (req, res) => {
    res.status(200).json(await cajaService.getCorteX(req.params.cve));
});

exports.cerrarTurno = asyncHandler(async (req, res) => {
    res.status(200).json(await cajaService.cerrarTurno(req.params.cve, req.body));
});

exports.getTurnosHistorial = asyncHandler(async (req, res) => {
    res.status(200).json(await cajaService.getTurnosHistorial(req.query));
});
