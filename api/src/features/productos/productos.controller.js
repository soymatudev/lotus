const productosService = require('./productos.service');
const asyncHandler = require('../../shared/utils/asyncHandler');

exports.search = asyncHandler(async (req, res) => {
    const { q = '', cve_almacen } = req.query;
    res.status(200).json(await productosService.searchProductos(q, cve_almacen));
});

exports.getPaginated = asyncHandler(async (req, res) => {
    res.status(200).json(await productosService.getPaginated(req.query));
});

exports.getByBarcode = asyncHandler(async (req, res) => {
    res.status(200).json(await productosService.findByBarcode(req.params.codigo, req.query.cve_almacen));
});

exports.getById = asyncHandler(async (req, res) => {
    res.status(200).json(await productosService.getById(req.params.cve));
});

exports.create = asyncHandler(async (req, res) => {
    res.status(201).json(await productosService.create(req.body));
});

exports.update = asyncHandler(async (req, res) => {
    res.status(200).json(await productosService.update(req.params.cve, req.body));
});

exports.remove = asyncHandler(async (req, res) => {
    await productosService.remove(req.params.cve);
    res.status(200).json({ message: 'Producto desactivado correctamente.' });
});

exports.addCodigoAlterno = asyncHandler(async (req, res) => {
    res.status(201).json(await productosService.addCodigoAlterno(req.params.cve, req.body));
});

exports.removeCodigoAlterno = asyncHandler(async (req, res) => {
    await productosService.removeCodigoAlterno(req.params.cve, req.params.codId);
    res.status(200).json({ message: 'Código alterno eliminado correctamente.' });
});

exports.upsertProveedor = asyncHandler(async (req, res) => {
    res.status(200).json(await productosService.upsertProductoProveedor(req.params.cve, req.body));
});

exports.removeProveedor = asyncHandler(async (req, res) => {
    await productosService.removeProductoProveedor(req.params.cve, req.params.provId);
    res.status(200).json({ message: 'Proveedor desvinculado del producto.' });
});
