import React, { useState, useEffect, useCallback, useRef } from 'react';
import { api } from '../../../shared/services/ApiClient';
import { Alerts } from '../../../shared/services/Alerts';
import Button from '../../../shared/components/Button';
import Modal from '../../../shared/components/Modal';
import bwipjs from 'bwip-js';
import { Package, Plus, Search, Edit2, Trash2, Barcode, DollarSign, Warehouse } from 'lucide-react';

const BarcodePreview = ({ code }) => {
  const canvasRef = useRef(null);
  useEffect(() => {
    if (!code || !canvasRef.current) return;
    try {
      bwipjs.toCanvas(canvasRef.current, {
        bcid: 'code128',
        text: String(code),
        scale: 2,
        height: 10,
        includetext: true,
        textxalign: 'center',
      });
    } catch {
      // ignorar si formato no válido
    }
  }, [code]);
  return <canvas ref={canvasRef} className="max-w-full bg-white p-1 rounded" />;
};

const ProductosPage = () => {
  const [productos, setProductos] = useState([]);
  const [term, setTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const [departamentos, setDepartamentos] = useState([]);
  const [marcas, setMarcas] = useState([]);
  const [unidades, setUnidades] = useState([]);
  const [impuestos, setImpuestos] = useState([]);
  const [listasPrecios, setListasPrecios] = useState([]);
  const [almacenes, setAlmacenes] = useState([]);

  const [isModalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    codigo_interno: '',
    nombre: '',
    presentacion: '',
    cve_departamento: '',
    cve_familia: '',
    cve_marca: '',
    cve_unidad_compra: 'CAJ',
    cve_unidad_venta: 'PZA',
    factor_compra_venta: 1,
    es_pesable: false,
    maneja_caducidad: false,
    cve_impuesto_1: '',
    cve_impuesto_2: '',
    clave_sat: '',
    unidad_sat: 'H87',
    precio_publico_inicial: '',
    almacen_inicial: '',
    stock_inicial: '0',
  });

  const [newCodigo, setNewCodigo] = useState({ codigo_barras: '', presentacion: 'PIEZA', factor_cantidad: 1 });
  const [preciosDraft, setPreciosDraft] = useState([]);

  const cargarCatalogos = useCallback(async () => {
    try {
      const [depRes, marRes, uniRes, impRes, lstRes, almRes] = await Promise.all([
        api.get('/clasificacion/arbol'),
        api.get('/marcas/all'),
        api.get('/unidades'),
        api.get('/impuestos'),
        api.get('/precios/listas'),
        api.get('/almacenes'),
      ]);
      setDepartamentos(Array.isArray(depRes) ? depRes : []);
      setMarcas(Array.isArray(marRes) ? marRes : []);
      setUnidades(Array.isArray(uniRes) ? uniRes : []);
      setImpuestos(Array.isArray(impRes) ? impRes : []);
      setListasPrecios(Array.isArray(lstRes) ? lstRes : []);
      setAlmacenes(Array.isArray(almRes) ? almRes : []);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const fetchProductos = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get(`/productos/paginated?page=1&pageSize=30&term=${encodeURIComponent(term)}`);
      setProductos(res?.productos || []);
    } catch (err) {
      Alerts.showError('Error', err.message);
    } finally {
      setLoading(false);
    }
  }, [term]);

  useEffect(() => {
    cargarCatalogos();
  }, [cargarCatalogos]);

  useEffect(() => {
    fetchProductos();
  }, [fetchProductos]);

  const abrirModal = (prod = null) => {
    setActiveTab('general');
    if (prod) {
      setEditing(prod);
      setForm({
        codigo_interno: prod.codigo_interno || '',
        nombre: prod.nombre || '',
        presentacion: prod.presentacion || '',
        cve_departamento: prod.cve_departamento || '',
        cve_familia: prod.cve_familia || '',
        cve_marca: prod.cve_marca || '',
        cve_unidad_compra: prod.cve_unidad_compra || 'CAJ',
        cve_unidad_venta: prod.cve_unidad_venta || 'PZA',
        factor_compra_venta: prod.factor_compra_venta || 1,
        es_pesable: Boolean(prod.es_pesable),
        maneja_caducidad: Boolean(prod.maneja_caducidad),
        cve_impuesto_1: prod.cve_impuesto_1 || '',
        cve_impuesto_2: prod.cve_impuesto_2 || '',
        clave_sat: prod.clave_sat || '',
        unidad_sat: prod.unidad_sat || 'H87',
        precio_publico_inicial: '',
        almacen_inicial: '',
        stock_inicial: '0',
      });
      setPreciosDraft(
        (prod.precios || []).map((p) => ({
          cve_lista_precio: p.cve_lista_precio,
          lista_nombre: p.lista_precio?.nombre,
          precio_publico: p.precio_publico,
          cantidad_minima: p.cantidad_minima,
        }))
      );
    } else {
      setEditing(null);
      setForm({
        codigo_interno: '',
        nombre: '',
        presentacion: '',
        cve_departamento: departamentos[0]?.clave || '',
        cve_familia: '',
        cve_marca: marcas[0]?.clave || '',
        cve_unidad_compra: 'CAJ',
        cve_unidad_venta: 'PZA',
        factor_compra_venta: 1,
        es_pesable: false,
        maneja_caducidad: false,
        cve_impuesto_1: impuestos[0]?.clave || '',
        cve_impuesto_2: '',
        clave_sat: '',
        unidad_sat: 'H87',
        precio_publico_inicial: '',
        almacen_inicial: almacenes[0]?.clave || '',
        stock_inicial: '0',
      });
      setPreciosDraft([]);
    }
    setModalOpen(true);
  };

  const handleGuardarGeneral = async (e) => {
    e.preventDefault();
    const payload = {
      codigo_interno: form.codigo_interno,
      nombre: form.nombre,
      presentacion: form.presentacion || null,
      cve_departamento: Number(form.cve_departamento),
      cve_familia: form.cve_familia ? Number(form.cve_familia) : null,
      cve_marca: form.cve_marca ? Number(form.cve_marca) : null,
      cve_unidad_compra: form.cve_unidad_compra,
      cve_unidad_venta: form.cve_unidad_venta,
      factor_compra_venta: Number(form.factor_compra_venta) || 1,
      es_pesable: Boolean(form.es_pesable),
      maneja_caducidad: Boolean(form.maneja_caducidad),
      cve_impuesto_1: form.cve_impuesto_1 ? Number(form.cve_impuesto_1) : null,
      cve_impuesto_2: form.cve_impuesto_2 ? Number(form.cve_impuesto_2) : null,
      clave_sat: form.clave_sat || null,
      unidad_sat: form.unidad_sat || null,
    };

    try {
      if (editing) {
        const updated = await api.put(`/productos/${editing.clave}`, payload);
        setEditing(updated);
        Alerts.showSuccess('Actualizado', 'Producto actualizado.');
      } else {
        const defLista = listasPrecios.find((l) => l.es_default) || listasPrecios[0];
        if (form.precio_publico_inicial && defLista) {
          payload.precios = [
            {
              cve_lista_precio: defLista.clave,
              precio_sin_impuesto: Number(form.precio_publico_inicial),
              precio_publico: Number(form.precio_publico_inicial),
              cantidad_minima: 1,
            },
          ];
        }
        if (form.almacen_inicial) {
          payload.existencias = [
            {
              cve_almacen: Number(form.almacen_inicial),
              stock_actual: Number(form.stock_inicial) || 0,
            },
          ];
        }
        const created = await api.post('/productos', payload);
        if (form.precio_publico_inicial && defLista) {
          await api.put(`/precios/producto/${created.clave}`, {
            precios: [{ cve_lista_precio: defLista.clave, precio_publico: Number(form.precio_publico_inicial), cantidad_minima: 1 }],
            motivo: 'Alta inicial',
          });
        }
        Alerts.showSuccess('Creado', 'Producto registrado correctamente.');
        setModalOpen(false);
      }
      fetchProductos();
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  const handleAgregarCodigo = async () => {
    if (!editing || !newCodigo.codigo_barras.trim()) return;
    try {
      await api.post(`/productos/${editing.clave}/codigos`, newCodigo);
      const refreshed = await api.get(`/productos/${editing.clave}`);
      setEditing(refreshed);
      setNewCodigo({ codigo_barras: '', presentacion: 'PIEZA', factor_cantidad: 1 });
      fetchProductos();
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  const handleEliminarCodigo = async (codId) => {
    try {
      await api.delete(`/productos/${editing.clave}/codigos/${codId}`);
      const refreshed = await api.get(`/productos/${editing.clave}`);
      setEditing(refreshed);
      fetchProductos();
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  const handleGuardarPrecios = async () => {
    if (!editing) return;
    try {
      await api.put(`/precios/producto/${editing.clave}`, {
        precios: preciosDraft.map((p) => ({
          cve_lista_precio: Number(p.cve_lista_precio),
          precio_publico: Number(p.precio_publico),
          cantidad_minima: Number(p.cantidad_minima) || 1,
        })),
        motivo: 'Edición desde catálogo',
      });
      const refreshed = await api.get(`/productos/${editing.clave}`);
      setEditing(refreshed);
      fetchProductos();
      Alerts.showSuccess('Precios Guardados', 'Se actualizaron los precios y su historial.');
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  const handleDelete = async (clave) => {
    const conf = await Alerts.confirmAction('¿Desactivar producto?', 'Ya no aparecerá en el POS.');
    if (!conf.isConfirmed) return;
    try {
      await api.delete(`/productos/${clave}`);
      fetchProductos();
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  const deptoObj = departamentos.find((d) => String(d.clave) === String(form.cve_departamento));

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 flex items-center justify-center">
            <Package size={18} />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 dark:text-slate-100">Catálogo de Productos (Abarrotes)</h1>
            <p className="text-xs text-slate-500">SKU, códigos alternos por caja/pieza, báscula, IVA+IEPS y escalas de precio</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar SKU, nombre o código..."
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
          </div>
          <Button onClick={() => abrirModal()}>
            <Plus size={14} /> Nuevo Producto
          </Button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3">SKU</th>
                <th>Producto</th>
                <th>Departamento / Marca</th>
                <th>Unidades</th>
                <th>Impuestos</th>
                <th>Precio Público</th>
                <th>Stock Total</th>
                <th className="px-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading ? (
                <tr><td colSpan={8} className="py-8 text-center text-slate-400">Cargando catálogo...</td></tr>
              ) : productos.map((p) => {
                const stockTot = (p.existencias || []).reduce((acc, ex) => acc + Number(ex.stock_actual), 0);
                const precioPub = p.precios?.[0]?.precio_publico || 0;
                return (
                  <tr key={p.clave} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                    <td className="px-4 py-2.5 font-mono text-[11px] font-bold">{p.codigo_interno}</td>
                    <td>
                      <div className="font-bold text-slate-900 dark:text-slate-100">{p.nombre}</div>
                      <div className="text-[11px] text-slate-400">{p.presentacion || '-'} {p.es_pesable ? '· Báscula KG' : ''}</div>
                    </td>
                    <td>
                      <div>{p.departamento?.nombre}</div>
                      <div className="text-[11px] text-slate-400">{p.marca?.descri || '-'}</div>
                    </td>
                    <td>{p.cve_unidad_venta} (Cja x{Number(p.factor_compra_venta)})</td>
                    <td>
                      <div className="flex flex-wrap gap-1">
                        {p.impuesto_1 && <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px]">{p.impuesto_1.codigo}</span>}
                        {p.impuesto_2 && <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 text-[10px]">{p.impuesto_2.codigo}</span>}
                      </div>
                    </td>
                    <td className="font-bold text-rose-600">${Number(precioPub).toFixed(2)}</td>
                    <td className="font-semibold">{stockTot}</td>
                    <td className="px-4 text-right space-x-1">
                      <button onClick={() => abrirModal(p)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600">
                        <Edit2 size={14} />
                      </button>
                      <button onClick={() => handleDelete(p.clave)} className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500">
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Producto con Pestañas */}
      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title={editing ? `Editar: ${editing.nombre}` : 'Nuevo Producto'} maxWidth="max-w-3xl">
        {editing && (
          <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800 pb-2 mb-4 text-xs">
            {[
              { id: 'general', label: 'General', icon: Package },
              { id: 'codigos', label: `Códigos (${editing.codigos_alternos?.length || 0})`, icon: Barcode },
              { id: 'precios', label: `Precios (${editing.precios?.length || 0})`, icon: DollarSign },
              { id: 'existencias', label: 'Existencias', icon: Warehouse },
            ].map((tb) => {
              const Icon = tb.icon;
              return (
                <button
                  key={tb.id}
                  type="button"
                  onClick={() => setActiveTab(tb.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 ${
                    activeTab === tb.id ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  <Icon size={13} /> {tb.label}
                </button>
              );
            })}
          </div>
        )}

        {activeTab === 'general' && (
          <form onSubmit={handleGuardarGeneral} className="space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Código Interno / SKU</label>
                <input type="text" required value={form.codigo_interno} onChange={(e) => setForm((p) => ({ ...p, codigo_interno: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              </div>
              <div className="sm:col-span-2">
                <label className="block font-bold uppercase text-slate-500 mb-1">Nombre del Producto</label>
                <input type="text" required value={form.nombre} onChange={(e) => setForm((p) => ({ ...p, nombre: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Departamento</label>
                <select required value={form.cve_departamento} onChange={(e) => setForm((p) => ({ ...p, cve_departamento: e.target.value, cve_familia: '' }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="">Seleccionar...</option>
                  {departamentos.map((d) => <option key={d.clave} value={d.clave}>{d.nombre}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Familia</label>
                <select value={form.cve_familia} onChange={(e) => setForm((p) => ({ ...p, cve_familia: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="">Opcional...</option>
                  {(deptoObj?.familias || []).map((f) => <option key={f.clave} value={f.clave}>{f.nombre}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Marca</label>
                <select value={form.cve_marca} onChange={(e) => setForm((p) => ({ ...p, cve_marca: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="">Opcional...</option>
                  {marcas.map((m) => <option key={m.clave} value={m.clave}>{m.descri}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Unidad Compra</label>
                <select value={form.cve_unidad_compra} onChange={(e) => setForm((p) => ({ ...p, cve_unidad_compra: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  {unidades.map((u) => <option key={u.clave} value={u.clave}>{u.clave} - {u.nombre}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Unidad Venta</label>
                <select value={form.cve_unidad_venta} onChange={(e) => setForm((p) => ({ ...p, cve_unidad_venta: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  {unidades.map((u) => <option key={u.clave} value={u.clave}>{u.clave} - {u.nombre}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Piezas por Caja</label>
                <input type="number" step="0.01" min="0.01" value={form.factor_compra_venta} onChange={(e) => setForm((p) => ({ ...p, factor_compra_venta: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Impuesto 1 (IVA)</label>
                <select value={form.cve_impuesto_1} onChange={(e) => setForm((p) => ({ ...p, cve_impuesto_1: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="">Ninguno</option>
                  {impuestos.map((i) => <option key={i.clave} value={i.clave}>{i.nombre}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Impuesto 2 (IEPS)</label>
                <select value={form.cve_impuesto_2} onChange={(e) => setForm((p) => ({ ...p, cve_impuesto_2: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                  <option value="">Ninguno</option>
                  {impuestos.map((i) => <option key={i.clave} value={i.clave}>{i.nombre}</option>)}
                </select>
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Clave SAT</label>
                <input type="text" value={form.clave_sat} onChange={(e) => setForm((p) => ({ ...p, clave_sat: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Presentación</label>
                <input type="text" value={form.presentacion} onChange={(e) => setForm((p) => ({ ...p, presentacion: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              </div>
            </div>

            {!editing && (
              <div className="grid grid-cols-3 gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Precio Público ($)</label>
                  <input type="number" step="0.01" value={form.precio_publico_inicial} onChange={(e) => setForm((p) => ({ ...p, precio_publico_inicial: e.target.value }))} placeholder="0.00" className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Almacén Inicial</label>
                  <select value={form.almacen_inicial} onChange={(e) => setForm((p) => ({ ...p, almacen_inicial: e.target.value }))} className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
                    {almacenes.map((a) => <option key={a.clave} value={a.clave}>{a.nombre}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block font-bold uppercase text-slate-500 mb-1">Stock Inicial</label>
                  <input type="number" step="0.01" value={form.stock_inicial} onChange={(e) => setForm((p) => ({ ...p, stock_inicial: e.target.value }))} className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.es_pesable} onChange={(e) => setForm((p) => ({ ...p, es_pesable: e.target.checked }))} />
                <span>Producto Pesable (Báscula KG)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.maneja_caducidad} onChange={(e) => setForm((p) => ({ ...p, maneja_caducidad: e.target.checked }))} />
                <span>Maneja Caducidad</span>
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setModalOpen(false)}>Cerrar</Button>
              <Button type="submit">Guardar Producto</Button>
            </div>
          </form>
        )}

        {activeTab === 'codigos' && editing && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
              <input type="text" placeholder="Código de barras" value={newCodigo.codigo_barras} onChange={(e) => setNewCodigo((p) => ({ ...p, codigo_barras: e.target.value }))} className="sm:col-span-2 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
              <select value={newCodigo.presentacion} onChange={(e) => setNewCodigo((p) => ({ ...p, presentacion: e.target.value }))} className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                <option value="PIEZA">PIEZA</option>
                <option value="CAJA">CAJA</option>
                <option value="PAQUETE">PAQUETE</option>
                <option value="GRANEL">GRANEL</option>
              </select>
              <div className="flex gap-2">
                <input type="number" step="0.01" placeholder="Factor" value={newCodigo.factor_cantidad} onChange={(e) => setNewCodigo((p) => ({ ...p, factor_cantidad: e.target.value }))} className="w-20 px-2 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
                <Button onClick={handleAgregarCodigo}>+</Button>
              </div>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl">
              {(editing.codigos_alternos || []).map((c) => (
                <div key={c.clave} className="p-3 flex items-center justify-between gap-4">
                  <div>
                    <div className="font-mono font-bold text-sm">{c.codigo_barras}</div>
                    <div className="text-slate-500">{c.presentacion} · Factor x{Number(c.factor_cantidad)}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <BarcodePreview code={c.codigo_barras} />
                    <button type="button" onClick={() => handleEliminarCodigo(c.clave)} className="text-rose-500 hover:text-rose-700 p-1">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'precios' && editing && (
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Define precios por lista y cantidad mínima (escala mayoreo):</span>
              <Button
                variant="secondary"
                onClick={() =>
                  setPreciosDraft((prev) => [
                    ...prev,
                    { cve_lista_precio: listasPrecios[0]?.clave || 1, precio_publico: 0, cantidad_minima: 1 },
                  ])
                }
              >
                + Agregar Nivel
              </Button>
            </div>
            <div className="space-y-2">
              {preciosDraft.map((pr, idx) => (
                <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                  <select
                    value={pr.cve_lista_precio}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPreciosDraft((prev) => prev.map((row, i) => (i === idx ? { ...row, cve_lista_precio: val } : row)));
                    }}
                    className="col-span-5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  >
                    {listasPrecios.map((l) => <option key={l.clave} value={l.clave}>{l.nombre}</option>)}
                  </select>
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Cant. Mín."
                    value={pr.cantidad_minima}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPreciosDraft((prev) => prev.map((row, i) => (i === idx ? { ...row, cantidad_minima: val } : row)));
                    }}
                    className="col-span-3 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                  />
                  <input
                    type="number"
                    step="0.01"
                    placeholder="Precio $"
                    value={pr.precio_publico}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPreciosDraft((prev) => prev.map((row, i) => (i === idx ? { ...row, precio_publico: val } : row)));
                    }}
                    className="col-span-3 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => setPreciosDraft((prev) => prev.filter((_, i) => i !== idx))}
                    className="col-span-1 text-rose-500 flex justify-center"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-2">
              <Button onClick={handleGuardarPrecios}>Guardar Precios</Button>
            </div>
          </div>
        )}

        {activeTab === 'existencias' && editing && (
          <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs">
            {(editing.existencias || []).length === 0 ? (
              <div className="p-6 text-center text-slate-400">Sin existencias registradas aún en almacenes.</div>
            ) : (
              editing.existencias.map((ex) => (
                <div key={ex.clave} className="p-3 flex justify-between">
                  <div>
                    <div className="font-bold">{ex.almacen?.nombre}</div>
                    <div className="text-slate-400">Ubicación: {ex.ubicacion || 'Sin asignar'}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-sm">{Number(ex.stock_actual)}</div>
                    <div className="text-slate-400">Costo prom: ${Number(ex.costo_promedio).toFixed(2)}</div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ProductosPage;
