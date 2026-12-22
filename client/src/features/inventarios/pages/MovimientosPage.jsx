import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../../shared/services/ApiClient';
import { Alerts } from '../../../shared/services/Alerts';
import Button from '../../../shared/components/Button';
import Modal from '../../../shared/components/Modal';
import { Boxes, Plus, ArrowLeftRight } from 'lucide-react';

const MovimientosPage = () => {
  const [existencias, setExistencias] = useState([]);
  const [kardex, setKardex] = useState([]);
  const [almacenes, setAlmacenes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [proveedores, setProveedores] = useState([]);
  const [almacenFilter, setAlmacenFilter] = useState('');
  const [tab, setTab] = useState('existencias');

  const [isMovOpen, setMovOpen] = useState(false);
  const [movForm, setMovForm] = useState({
    tipo_movimiento: 'ENTRADA_COMPRA',
    cve_almacen: '',
    cve_almacen_destino: '',
    cve_proveedor: '',
    referencia: '',
    observaciones: '',
    cve_producto: '',
    cantidad: '1',
    costo_unitario: '0',
  });

  const cargarTodo = useCallback(async () => {
    try {
      const [almRes, prodRes, provRes] = await Promise.all([
        api.get('/almacenes'),
        api.get('/productos?q='),
        api.get('/proveedores'),
      ]);
      setAlmacenes(Array.isArray(almRes) ? almRes : []);
      setProductos(Array.isArray(prodRes) ? prodRes : []);
      setProveedores(Array.isArray(provRes) ? provRes : []);

      const qs = almacenFilter ? `?cve_almacen=${almacenFilter}` : '';
      const [exRes, karRes] = await Promise.all([
        api.get(`/inventarios/existencias${qs}`),
        api.get(`/inventarios/kardex${qs}`),
      ]);
      setExistencias(Array.isArray(exRes) ? exRes : []);
      setKardex(karRes?.movimientos || []);
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  }, [almacenFilter]);

  useEffect(() => {
    const timer = setTimeout(() => {
      cargarTodo();
    }, 0);
    return () => clearTimeout(timer);
  }, [cargarTodo]);

  const handleRegistrarMov = async (e) => {
    e.preventDefault();
    try {
      await api.post('/inventarios/movimiento', {
        tipo_movimiento: movForm.tipo_movimiento,
        cve_almacen: Number(movForm.cve_almacen),
        cve_almacen_destino: movForm.cve_almacen_destino ? Number(movForm.cve_almacen_destino) : null,
        cve_proveedor: movForm.cve_proveedor ? Number(movForm.cve_proveedor) : null,
        referencia: movForm.referencia || null,
        observaciones: movForm.observaciones || null,
        detalles: [
          {
            cve_producto: Number(movForm.cve_producto),
            cantidad: Number(movForm.cantidad),
            costo_unitario: Number(movForm.costo_unitario) || 0,
          },
        ],
      });
      setMovOpen(false);
      Alerts.showSuccess('Movimiento Registrado', 'Se actualizó el inventario y Kardex.');
      cargarTodo();
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-50 dark:bg-cyan-950/50 text-cyan-600 flex items-center justify-center">
            <Boxes size={18} />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 dark:text-slate-100">Inventarios, Compras y Kardex</h1>
            <p className="text-xs text-slate-500">Existencias por almacén, entradas de compra, traspasos, ajustes y mermas</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={almacenFilter}
            onChange={(e) => setAlmacenFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
          >
            <option value="">Todos los almacenes</option>
            {almacenes.map((a) => <option key={a.clave} value={a.clave}>{a.nombre}</option>)}
          </select>
          <Button
            onClick={() => {
              setMovForm((p) => ({
                ...p,
                cve_almacen: almacenes[0]?.clave || '',
                cve_producto: productos[0]?.clave || '',
              }));
              setMovOpen(true);
            }}
          >
            <Plus size={14} /> Nuevo Movimiento
          </Button>
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setTab('existencias')}
          className={`px-4 py-1.5 rounded-xl text-xs font-bold ${tab === 'existencias' ? 'bg-rose-600 text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}`}
        >
          Existencias ({existencias.length})
        </button>
        <button
          onClick={() => setTab('kardex')}
          className={`px-4 py-1.5 rounded-xl text-xs font-bold ${tab === 'kardex' ? 'bg-rose-600 text-white' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}`}
        >
          Kardex ({kardex.length})
        </button>
      </div>

      {tab === 'existencias' ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3">Producto</th>
                <th>Almacén</th>
                <th>Ubicación</th>
                <th>Stock Actual</th>
                <th>Mínimo</th>
                <th>Costo Prom.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {existencias.map((ex) => {
                const bajo = Number(ex.stock_actual) <= Number(ex.stock_minimo);
                return (
                  <tr key={ex.clave}>
                    <td className="px-4 py-2.5 font-bold">{ex.producto?.nombre}</td>
                    <td>{ex.almacen?.nombre}</td>
                    <td className="text-slate-400">{ex.ubicacion || '-'}</td>
                    <td className={`font-bold ${bajo ? 'text-amber-600' : 'text-emerald-600'}`}>{Number(ex.stock_actual)}</td>
                    <td className="text-slate-500">{Number(ex.stock_minimo)}</td>
                    <td>${Number(ex.costo_promedio).toFixed(2)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3">Folio</th>
                <th>Fecha</th>
                <th>Tipo</th>
                <th>Almacén</th>
                <th>Detalle</th>
                <th>Usuario</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {kardex.map((m) => (
                <tr key={m.clave}>
                  <td className="px-4 py-2.5 font-mono font-bold">{m.folio}</td>
                  <td className="text-slate-500">{new Date(m.fecha_hora).toLocaleString('es-MX')}</td>
                  <td><span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-semibold text-[10px]">{m.tipo_movimiento}</span></td>
                  <td>{m.almacen?.nombre} {m.almacen_destino ? `→ ${m.almacen_destino.nombre}` : ''}</td>
                  <td>{(m.detalles || []).map((d) => `${d.producto?.nombre} (${Number(d.cantidad)})`).join(', ')}</td>
                  <td>{m.usuario?.username}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal isOpen={isMovOpen} onClose={() => setMovOpen(false)} title="Registrar Movimiento de Inventario">
        <form onSubmit={handleRegistrarMov} className="space-y-3 text-xs">
          <select value={movForm.tipo_movimiento} onChange={(e) => setMovForm((p) => ({ ...p, tipo_movimiento: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold">
            <option value="ENTRADA_COMPRA">Entrada por Compra</option>
            <option value="TRASPASO">Traspaso entre Almacenes</option>
            <option value="AJUSTE_MAS">Ajuste Positivo (+)</option>
            <option value="AJUSTE_MENOS">Ajuste Negativo (-)</option>
            <option value="MERMA">Merma</option>
          </select>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Almacén Origen</label>
              <select value={movForm.cve_almacen} onChange={(e) => setMovForm((p) => ({ ...p, cve_almacen: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                {almacenes.map((a) => <option key={a.clave} value={a.clave}>{a.nombre}</option>)}
              </select>
            </div>
            {movForm.tipo_movimiento === 'TRASPASO' && (
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Almacén Destino</label>
                <select required value={movForm.cve_almacen_destino} onChange={(e) => setMovForm((p) => ({ ...p, cve_almacen_destino: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="">Seleccionar...</option>
                  {almacenes.map((a) => <option key={a.clave} value={a.clave}>{a.nombre}</option>)}
                </select>
              </div>
            )}
            {movForm.tipo_movimiento === 'ENTRADA_COMPRA' && (
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Proveedor</label>
                <select value={movForm.cve_proveedor} onChange={(e) => setMovForm((p) => ({ ...p, cve_proveedor: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="">Opcional...</option>
                  {proveedores.map((pr) => <option key={pr.clave} value={pr.clave}>{pr.razon_social}</option>)}
                </select>
              </div>
            )}
          </div>

          <select value={movForm.cve_producto} onChange={(e) => setMovForm((p) => ({ ...p, cve_producto: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
            {productos.map((pr) => <option key={pr.clave} value={pr.clave}>{pr.codigo_interno} - {pr.nombre}</option>)}
          </select>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Cantidad</label>
              <input type="number" step="0.001" required value={movForm.cantidad} onChange={(e) => setMovForm((p) => ({ ...p, cantidad: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold" />
            </div>
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Costo Unitario ($)</label>
              <input type="number" step="0.0001" value={movForm.costo_unitario} onChange={(e) => setMovForm((p) => ({ ...p, costo_unitario: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            </div>
          </div>

          <input type="text" placeholder="Referencia / Factura de compra" value={movForm.referencia} onChange={(e) => setMovForm((p) => ({ ...p, referencia: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setMovOpen(false)}>Cancelar</Button>
            <Button type="submit"><ArrowLeftRight size={14} /> Aplicar</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default MovimientosPage;
