const posService = require('./pos.service');
const asyncHandler = require('../../shared/utils/asyncHandler');

exports.crearTicket = asyncHandler(async (req, res) => {
    const ticket = await posService.crearTicket(req.body, req.user.clave);
    res.status(201).json(ticket);
});

exports.getTickets = asyncHandler(async (req, res) => {
    res.status(200).json(await posService.getTickets(req.query));
});

exports.getTicketById = asyncHandler(async (req, res) => {
    res.status(200).json(await posService.getTicketById(req.params.cve));
});

exports.agregarItem = asyncHandler(async (req, res) => {
    res.status(200).json(await posService.agregarItemTicket(req.params.cve, req.body));
});

exports.actualizarItem = asyncHandler(async (req, res) => {
    res.status(200).json(await posService.actualizarItemTicket(req.params.cve, req.params.itemId, req.body));
});

exports.eliminarItem = asyncHandler(async (req, res) => {
    res.status(200).json(await posService.eliminarItemTicket(req.params.cve, req.params.itemId));
});

exports.actualizarCabecera = asyncHandler(async (req, res) => {
    res.status(200).json(await posService.actualizarTicketCabecera(req.params.cve, req.body));
});

exports.cobrarTicket = asyncHandler(async (req, res) => {
    const venta = await posService.cobrarTicket(req.params.cve, req.body, req.user.clave);
    res.status(201).json(venta);
});

exports.getVentas = asyncHandler(async (req, res) => {
    res.status(200).json(await posService.getVentas(req.query));
});

exports.getVentaById = asyncHandler(async (req, res) => {
    res.status(200).json(await posService.getVentaById(req.params.cve));
});

exports.crearDevolucion = asyncHandler(async (req, res) => {
    const dev = await posService.crearDevolucion(req.params.cve, req.body, req.user.clave);
    res.status(201).json(dev);
});
