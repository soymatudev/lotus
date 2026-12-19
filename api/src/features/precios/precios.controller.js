const preciosService = require('./precios.service');
const pricingEngine = require('./pricingEngine.service');
const asyncHandler = require('../../shared/utils/asyncHandler');

exports.getListas = asyncHandler(async (req, res) => {
    res.status(200).json(await preciosService.getListas());
});

exports.createLista = asyncHandler(async (req, res) => {
    res.status(201).json(await preciosService.createLista(req.body));
});

exports.updateLista = asyncHandler(async (req, res) => {
    res.status(200).json(await preciosService.updateLista(req.params.cve, req.body));
});

exports.getPreciosProducto = asyncHandler(async (req, res) => {
    res.status(200).json(await preciosService.getPreciosProducto(req.params.cveProducto));
});

exports.upsertPreciosProducto = asyncHandler(async (req, res) => {
    const { precios, motivo } = req.body;
    const data = await preciosService.upsertPreciosProducto(
        req.params.cveProducto,
        precios,
        req.user?.clave,
        motivo
    );
    res.status(200).json(data);
});

exports.getHistorialProducto = asyncHandler(async (req, res) => {
    res.status(200).json(await preciosService.getHistorialProducto(req.params.cveProducto));
});

exports.getPoliticas = asyncHandler(async (req, res) => {
    res.status(200).json(await preciosService.getPoliticas(req.query.cve_sucursal));
});

exports.upsertPolitica = asyncHandler(async (req, res) => {
    res.status(200).json(await preciosService.upsertPolitica(req.body));
});

exports.getPromociones = asyncHandler(async (req, res) => {
    res.status(200).json(await preciosService.getPromociones(req.query.activas === 'true'));
});

exports.createPromocion = asyncHandler(async (req, res) => {
    res.status(201).json(await preciosService.createPromocion(req.body));
});

exports.updatePromocion = asyncHandler(async (req, res) => {
    res.status(200).json(await preciosService.updatePromocion(req.params.cve, req.body));
});

exports.deletePromocion = asyncHandler(async (req, res) => {
    await preciosService.deletePromocion(req.params.cve);
    res.status(200).json({ message: 'Promoción desactivada correctamente.' });
});

exports.resolverItem = asyncHandler(async (req, res) => {
    res.status(200).json(await pricingEngine.resolverItem(req.body));
});

exports.cotizarCarrito = asyncHandler(async (req, res) => {
    res.status(200).json(await pricingEngine.cotizarCarrito(req.body));
});
