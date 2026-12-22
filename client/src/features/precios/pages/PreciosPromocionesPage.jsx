import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../../shared/services/ApiClient';
import { Alerts } from '../../../shared/services/Alerts';
import Button from '../../../shared/components/Button';
import Modal from '../../../shared/components/Modal';
import { Tags, Plus, Percent } from 'lucide-react';

const PreciosPromocionesPage = () => {
  const [listas, setListas] = useState([]);
  const [promociones, setPromociones] = useState([]);
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isListaOpen, setListaOpen] = useState(false);
  const [listaForm, setListaForm] = useState({ codigo: '', nombre: '', orden: 4, es_default: false });

  const [isPromoOpen, setPromoOpen] = useState(false);
  const [promoForm, setPromoForm] = useState({
    codigo: '',
    nombre: '',
    tipo_promocion: 'PORCENTAJE',
    valor: '10',
    monto_minimo: '0',
    fecha_inicio: new Date().toISOString().slice(0, 10),
    fecha_fin: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
    cve_producto: '',
    cantidad_requerida: '2',
    cantidad_bonificada: '1',
  });

  const cargarTodo = useCallback(async () => {
    setLoading(true);
    try {
      const [lst, proms, prods] = await Promise.all([
        api.get('/precios/listas'),
        api.get('/precios/promociones'),
        api.get('/productos?q='),
      ]);
      setListas(Array.isArray(lst) ? lst : []);
      setPromociones(Array.isArray(proms) ? proms : []);
      setProductos(Array.isArray(prods) ? prods : []);
    } catch (err) {
      Alerts.showError('Error', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarTodo();
  }, [cargarTodo]);

  const handleCrearLista = async (e) => {
    e.preventDefault();
    try {
      await api.post('/precios/listas', { ...listaForm, orden: Number(listaForm.orden) });
      setListaOpen(false);
      setListaForm({ codigo: '', nombre: '', orden: 4, es_default: false });
      cargarTodo();
      Alerts.showSuccess('Lista Creada', 'Lista de precios guardada.');
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  const handleCrearPromo = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        codigo: promoForm.codigo,
        nombre: promoForm.nombre,
        tipo_promocion: promoForm.tipo_promocion,
        valor: Number(promoForm.valor) || 0,
        monto_minimo: Number(promoForm.monto_minimo) || 0,
        fecha_inicio: promoForm.fecha_inicio,
        fecha_fin: promoForm.fecha_fin,
        detalles: promoForm.cve_producto
          ? [
              {
                cve_producto: Number(promoForm.cve_producto),
                rol: 'APLICA',
                cantidad_requerida: Number(promoForm.cantidad_requerida) || 1,
                cantidad_bonificada: Number(promoForm.cantidad_bonificada) || 0,
              },
            ]
          : [],
      };
      await api.post('/precios/promociones', payload);
      setPromoOpen(false);
      cargarTodo();
      Alerts.showSuccess('Promoción Creada', 'Promoción activada.');
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-5">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-600 flex items-center justify-center">
            <Tags size={18} />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 dark:text-slate-100">Listas de Precios y Promociones</h1>
            <p className="text-xs text-slate-500">Niveles de precio (Menudeo, Medio Mayoreo, Mayoreo) y motor de descuentos/NxM</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => setListaOpen(true)}><Plus size={14} /> Nueva Lista</Button>
          <Button onClick={() => setPromoOpen(true)}><Percent size={14} /> Nueva Promoción</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Listas */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
          <h3 className="text-xs font-bold uppercase text-slate-500 mb-3">Listas de Precios ({listas.length})</h3>
          <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            {listas.map((l) => (
              <div key={l.clave} className="py-2.5 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-100">{l.nombre}</span>
                  <span className="ml-2 font-mono text-[11px] text-slate-400">{l.codigo}</span>
                </div>
                {l.es_default && <span className="px-2 py-0.5 rounded-full bg-rose-50 text-rose-600 text-[10px] font-bold">DEFAULT</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Promociones */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
          <h3 className="text-xs font-bold uppercase text-slate-500 mb-3">Promociones ({promociones.length})</h3>
          {loading ? (
            <p className="text-xs text-slate-400 py-4 text-center">Cargando...</p>
          ) : promociones.length === 0 ? (
            <p className="text-xs text-slate-400 py-4 text-center">No hay promociones registradas.</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {promociones.map((pr) => (
                <div key={pr.clave} className="py-2.5 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-slate-100">{pr.nombre}</div>
                    <div className="text-[11px] text-slate-400">
                      {pr.tipo_promocion} · Vigencia: {new Date(pr.fecha_inicio).toLocaleDateString('es-MX')} - {new Date(pr.fecha_fin).toLocaleDateString('es-MX')}
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${pr.status ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                    {pr.status ? 'ACTIVA' : 'INACTIVA'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal isOpen={isListaOpen} onClose={() => setListaOpen(false)} title="Nueva Lista de Precios">
        <form onSubmit={handleCrearLista} className="space-y-3 text-xs">
          <input type="text" required placeholder="Código (ej. MAYOREO_ESP)" value={listaForm.codigo} onChange={(e) => setListaForm((p) => ({ ...p, codigo: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
          <input type="text" required placeholder="Nombre" value={listaForm.nombre} onChange={(e) => setListaForm((p) => ({ ...p, nombre: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setListaOpen(false)}>Cancelar</Button>
            <Button type="submit">Guardar</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={isPromoOpen} onClose={() => setPromoOpen(false)} title="Nueva Promoción">
        <form onSubmit={handleCrearPromo} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <input type="text" required placeholder="Código (ej. PROMO-2X1)" value={promoForm.codigo} onChange={(e) => setPromoForm((p) => ({ ...p, codigo: e.target.value }))} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <select value={promoForm.tipo_promocion} onChange={(e) => setPromoForm((p) => ({ ...p, tipo_promocion: e.target.value }))} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
              <option value="PORCENTAJE">Descuento %</option>
              <option value="MONTO_FIJO">Descuento $ Fijo</option>
              <option value="PRECIO_ESPECIAL">Precio Especial</option>
              <option value="NXM">NxM (ej. 2x1, 3x2)</option>
              <option value="DESCUENTO_TICKET">Descuento por Monto Ticket</option>
            </select>
          </div>
          <input type="text" required placeholder="Nombre de la promoción" value={promoForm.nombre} onChange={(e) => setPromoForm((p) => ({ ...p, nombre: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
          <div className="grid grid-cols-2 gap-3">
            <input type="number" step="0.01" placeholder="Valor (% o $)" value={promoForm.valor} onChange={(e) => setPromoForm((p) => ({ ...p, valor: e.target.value }))} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <input type="number" step="0.01" placeholder="Monto mínimo ticket" value={promoForm.monto_minimo} onChange={(e) => setPromoForm((p) => ({ ...p, monto_minimo: e.target.value }))} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
          </div>
          {promoForm.tipo_promocion !== 'DESCUENTO_TICKET' && (
            <select value={promoForm.cve_producto} onChange={(e) => setPromoForm((p) => ({ ...p, cve_producto: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
              <option value="">Seleccionar producto participante...</option>
              {productos.map((pr) => <option key={pr.clave} value={pr.clave}>{pr.nombre}</option>)}
            </select>
          )}
          <div className="grid grid-cols-2 gap-3">
            <input type="date" value={promoForm.fecha_inicio} onChange={(e) => setPromoForm((p) => ({ ...p, fecha_inicio: e.target.value }))} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            <input type="date" value={promoForm.fecha_fin} onChange={(e) => setPromoForm((p) => ({ ...p, fecha_fin: e.target.value }))} className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setPromoOpen(false)}>Cancelar</Button>
            <Button type="submit">Guardar Promoción</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PreciosPromocionesPage;
