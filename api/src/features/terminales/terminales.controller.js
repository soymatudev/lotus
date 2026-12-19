const terminalesService = require('./terminales.service');
const asyncHandler = require('../../shared/utils/asyncHandler');

exports.getProveedores = asyncHandler(async (req, res) => {
    res.status(200).json(await terminalesService.getProveedores());
});

exports.getTerminales = asyncHandler(async (req, res) => {
    res.status(200).json(await terminalesService.getTerminales(req.query.cve_sucursal));
});

exports.createTerminal = asyncHandler(async (req, res) => {
    res.status(201).json(await terminalesService.createTerminal(req.body));
});

exports.updateTerminal = asyncHandler(async (req, res) => {
    res.status(200).json(await terminalesService.updateTerminal(req.params.cve, req.body));
});

exports.deleteTerminal = asyncHandler(async (req, res) => {
    await terminalesService.deleteTerminal(req.params.cve);
    res.status(200).json({ message: 'Terminal desactivada correctamente.' });
});

exports.probarConexion = asyncHandler(async (req, res) => {
    res.status(200).json(await terminalesService.probarConexion(req.params.cve));
});

exports.iniciarCobro = asyncHandler(async (req, res) => {
    res.status(201).json(await terminalesService.iniciarCobro(req.body));
});

exports.confirmarCobro = asyncHandler(async (req, res) => {
    res.status(200).json(await terminalesService.confirmarCobro(req.params.uuid, req.body));
});

exports.consultarEstado = asyncHandler(async (req, res) => {
    res.status(200).json(await terminalesService.consultarEstado(req.params.uuid));
});

exports.cancelarIntento = asyncHandler(async (req, res) => {
    res.status(200).json(await terminalesService.cancelarIntento(req.params.uuid));
});

exports.devolverTransaccion = asyncHandler(async (req, res) => {
    res.status(201).json(await terminalesService.devolverTransaccion(req.params.uuid, req.body));
});

exports.getTransacciones = asyncHandler(async (req, res) => {
    res.status(200).json(await terminalesService.getTransacciones(req.query));
});

exports.webhookMercadoPago = asyncHandler(async (req, res) => {
    const result = await terminalesService.procesarWebhookMercadoPago(req.body);
    res.status(200).json(result);
});
