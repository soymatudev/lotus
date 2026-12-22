import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../../shared/services/ApiClient';
import { Alerts } from '../../../shared/services/Alerts';
import Button from '../../../shared/components/Button';
import Modal from '../../../shared/components/Modal';
import { useUI } from '../../../shared/context/UIContext';
import { imprimirTicketVenta } from '../../../shared/utils/thermalPrint';
import { BarChart3, Search, Printer, RotateCcw, Eye } from 'lucide-react';

const VentasReportesPage = () => {
  const { activeEmpresa } = useUI();
  const [ventas, setVentas] = useState([]);
  const [folioFilter, setFolioFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedVenta, setSelectedVenta] = useState(null);

  const [isDevOpen, setDevOpen] = useState(false);
  const [devMotivo, setDevMotivo] = useState('');
  const [devMetodo, setDevMetodo] = useState('EFECTIVO');
  const [devCantidades, setDevCantidades] = useState({});

  const fetchVentas = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({ page: 1, pageSize: 30, ...(folioFilter ? { folio: folioFilter } : {}) });
      const res = await api.get(`/pos/ventas?${qs.toString()}`);
      setVentas(res?.ventas || []);
    } catch (err) {
      Alerts.showError('Error', err.message);
    } finally {
      setLoading(false);
    }
  }, [folioFilter]);

  useEffect(() => {
    fetchVentas();
  }, [fetchVentas]);

  const abrirDevolucion = (venta) => {
    setSelectedVenta(venta);
    const map = {};
    (venta.partidas || []).forEach((p) => {
      map[p.clave] = String(Number(p.cantidad));
    });
    setDevCantidades(map);
    setDevMotivo('');
    setDevMetodo('EFECTIVO');
    setDevOpen(true);
  };

  const handleDevolucion = async (e) => {
    e.preventDefault();
    if (!selectedVenta) return;
    const partidas = (selectedVenta.partidas || [])
      .map((p) => ({
        cve_de_venta: p.clave,
        cantidad: Number(devCantidades[p.clave] || 0),
        reingresa_inventario: true,
      }))
      .filter((x) => x.cantidad > 0);

    if (partidas.length === 0) {
      Alerts.showError('Atención', 'Indica al menos una partida con cantidad mayor a cero.');
      return;
    }

    try {
      const dev = await api.post(`/pos/ventas/${selectedVenta.clave}/devolucion`, {
        motivo: devMotivo,
        metodo_reembolso: devMetodo,
        partidas,
      });
      setDevOpen(false);
      Alerts.showSuccess('Devolución Registrada', `Folio ${dev.folio_devolucion} por $${Number(dev.total).toFixed(2)}.`);
      fetchVentas();
    } catch (err) {
      Alerts.showError('No se pudo devolver', err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 flex items-center justify-center">
            <BarChart3 size={18} />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 dark:text-slate-100">Historial de Ventas y Devoluciones</h1>
            <p className="text-xs text-slate-500">Consulta tickets cobrados, pagos mixtos, reimpresión y devoluciones</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar folio..."
              value={folioFilter}
              onChange={(e) => setFolioFilter(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
          </div>
          <Button variant="outline" onClick={fetchVentas}>Actualizar</Button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3">Folio</th>
                <th>Fecha</th>
                <th>Cliente</th>
                <th>Pagos</th>
                <th>IVA / IEPS</th>
                <th>Total</th>
                <th>Estatus</th>
                <th className="px-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading ? (
                <tr><td colSpan={8} className="py-8 text-center text-slate-400">Cargando ventas...</td></tr>
              ) : ventas.length === 0 ? (
                <tr><td colSpan={8} className="py-8 text-center text-slate-400">No se encontraron ventas.</td></tr>
              ) : (
                ventas.map((v) => (
                  <tr key={v.clave} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                    <td className="px-4 py-2.5 font-bold text-slate-900 dark:text-slate-100">{v.folio_venta}</td>
                    <td className="text-slate-500">{new Date(v.fecha_hora).toLocaleString('es-MX')}</td>
                    <td>{v.cliente?.razon_social || 'Público en General'}</td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {(v.pagos || []).map((pg) => (
                          <span key={pg.clave} className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold">
                            {pg.metodo_pago.replace('_', ' ')} ${Number(pg.monto).toFixed(2)}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="text-slate-500">
                      ${Number(v.impuesto_iva).toFixed(2)} / ${Number(v.impuesto_ieps).toFixed(2)}
                    </td>
                    <td className="font-bold text-slate-900 dark:text-slate-100">${Number(v.total).toFixed(2)}</td>
                    <td>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        v.estatus_venta === 'PAGADO'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}>
                        {v.estatus_venta}
                      </span>
                    </td>
                    <td className="px-4 text-right space-x-1">
                      <button
                        onClick={() => setSelectedVenta(v)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600"
                        title="Ver detalle"
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        onClick={() => imprimirTicketVenta(v, activeEmpresa)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-blue-600"
                        title="Reimprimir ticket"
                      >
                        <Printer size={14} />
                      </button>
                      {v.estatus_venta !== 'DEVUELTO_TOTAL' && v.estatus_venta !== 'CANCELADO' && (
                        <button
                          onClick={() => abrirDevolucion(v)}
                          className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-600"
                          title="Devolución"
                        >
                          <RotateCcw size={14} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Detalle Venta */}
      <Modal isOpen={Boolean(selectedVenta) && !isDevOpen} onClose={() => setSelectedVenta(null)} title={`Detalle Venta ${selectedVenta?.folio_venta || ''}`} maxWidth="max-w-xl">
        {selectedVenta && (
          <div className="space-y-3 text-xs">
            <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
              {(selectedVenta.partidas || []).map((p) => (
                <div key={p.clave} className="p-2.5 flex justify-between">
                  <div>
                    <div className="font-bold">{p.producto?.nombre}</div>
                    <div className="text-slate-400">
                      {Number(p.cantidad)} x ${Number(p.precio_unitario).toFixed(2)} ({p.presentacion})
                    </div>
                  </div>
                  <div className="font-bold">${Number(p.total).toFixed(2)}</div>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <Button onClick={() => imprimirTicketVenta(selectedVenta, activeEmpresa)}>
                <Printer size={14} /> Imprimir Ticket
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Modal Devolución */}
      <Modal isOpen={isDevOpen} onClose={() => setDevOpen(false)} title={`Devolución sobre ${selectedVenta?.folio_venta || ''}`} maxWidth="max-w-xl">
        {selectedVenta && (
          <form onSubmit={handleDevolucion} className="space-y-3 text-xs">
            <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl max-h-48 overflow-y-auto">
              {(selectedVenta.partidas || []).map((p) => (
                <div key={p.clave} className="p-2.5 flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold">{p.producto?.nombre}</div>
                    <div className="text-slate-400">Comprado: {Number(p.cantidad)}</div>
                  </div>
                  <input
                    type="number"
                    step="0.001"
                    min="0"
                    max={Number(p.cantidad)}
                    value={devCantidades[p.clave] || '0'}
                    onChange={(e) => setDevCantidades((prev) => ({ ...prev, [p.clave]: e.target.value }))}
                    className="w-20 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-right font-bold"
                  />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Método de Reembolso</label>
                <select
                  value={devMetodo}
                  onChange={(e) => setDevMetodo(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="EFECTIVO">Efectivo</option>
                  <option value="TARJETA">Tarjeta</option>
                  <option value="CREDITO_CLIENTE">Crédito Cliente</option>
                  <option value="NOTA_CREDITO">Nota de Crédito</option>
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Motivo</label>
                <input
                  type="text"
                  required
                  value={devMotivo}
                  onChange={(e) => setDevMotivo(e.target.value)}
                  placeholder="Producto dañado, cambio..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setDevOpen(false)}>Cancelar</Button>
              <Button type="submit">Confirmar Devolución</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default VentasReportesPage;
