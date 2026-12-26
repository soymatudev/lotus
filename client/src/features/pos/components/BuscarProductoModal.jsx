import React, { useState, useEffect, useRef, useCallback } from 'react';
import Modal from '../../../shared/components/Modal';
import { PosService } from '../services/posService';
import { Search, Scale, Loader2, Package } from 'lucide-react';

const getProductoPreciosResumen = (prod) => {
  const precios = (prod.precios || []).filter((p) => p.status !== false);
  const codigos = prod.codigos_alternos || [];

  // Precio base P (Pieza / Unidad Venta)
  const precioBaseRow =
    precios.find((p) => p.lista_precio?.es_default && Number(p.cantidad_minima) <= 1) ||
    precios.find((p) => Number(p.cantidad_minima) <= 1) ||
    precios[0];
  const precioPieza = precioBaseRow ? Number(precioBaseRow.precio_publico) : null;

  // Precio C (Caja)
  const codigoCaja = codigos.find((c) => c.presentacion === 'CAJA');
  const factorCaja = codigoCaja ? Number(codigoCaja.factor_cantidad) : Number(prod.factor_compra_venta || 1);
  const tieneCaja = Boolean(codigoCaja) || (prod.cve_unidad_compra === 'CAJ' && factorCaja > 1) || factorCaja > 1;

  let precioCaja = null;
  if (tieneCaja && precioPieza !== null) {
    const precioMayoreoCaja = precios.find(
      (p) =>
        p.lista_precio?.codigo === 'CAJA' ||
        p.lista_precio?.codigo === 'MAYOREO' ||
        (factorCaja > 1 && Number(p.cantidad_minima) >= factorCaja)
    );
    const unitarioCaja = precioMayoreoCaja ? Number(precioMayoreoCaja.precio_publico) : precioPieza;
    precioCaja = Number((unitarioCaja * factorCaja).toFixed(2));
  }

  // Precio A (Abo / Fracción / Granel)
  const codigoGranel = codigos.find((c) => c.presentacion === 'GRANEL');
  const factorFracc = Number(prod.factor_fraccion || 1);
  const tieneAbo = Boolean(prod.es_pesable || prod.cve_unidad_fraccion || factorFracc > 1 || codigoGranel);
  let precioAbo = null;
  if (tieneAbo && precioPieza !== null) {
    precioAbo = factorFracc > 1 ? Number((precioPieza / factorFracc).toFixed(2)) : precioPieza;
  }

  // Mayoreo (escalas con cantidad_minima > 1 o lista MAYOREO / MEDIO_MAYOREO)
  const escalasMayoreo = precios
    .filter(
      (p) =>
        Number(p.cantidad_minima) > 1 ||
        ['MAYOREO', 'MEDIO_MAYOREO'].includes(p.lista_precio?.codigo)
    )
    .sort((a, b) => Number(a.cantidad_minima) - Number(b.cantidad_minima));

  return {
    precioAbo,
    tieneAbo,
    precioPieza,
    precioCaja,
    tieneCaja,
    factorCaja,
    codigoCaja,
    codigoPieza: codigos.find((c) => c.presentacion === 'PIEZA' || c.es_principal) || null,
    escalasMayoreo,
  };
};

const BuscarProductoModal = ({ isOpen, onClose, cveAlmacen, initialQuery = '', onSelectProducto }) => {
  const inputRef = useRef(null);
  const [query, setQuery] = useState('');
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const buscar = useCallback(
    async (texto) => {
      setLoading(true);
      try {
        const res = await PosService.buscarProductos(texto, cveAlmacen);
        const list = Array.isArray(res) ? res : [];
        setProductos(list);
        setSelectedIndex(0);
      } catch {
        setProductos([]);
      } finally {
        setLoading(false);
      }
    },
    [cveAlmacen]
  );

  useEffect(() => {
    if (isOpen) {
      const startQ = initialQuery || '';
      setQuery(startQ);
      buscar(startQ);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen, initialQuery, buscar]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      buscar(query);
    }, 180);
    return () => clearTimeout(timer);
  }, [query, isOpen, buscar]);

  const seleccionar = (prod, modo = 'P') => {
    const info = getProductoPreciosResumen(prod);
    if (modo === 'C' && info.tieneCaja) {
      if (info.codigoCaja) {
        onSelectProducto({ codigo: info.codigoCaja.codigo_barras, cantidad: 1 });
      } else {
        onSelectProducto({ cve_producto: prod.clave, cantidad: info.factorCaja });
      }
      return;
    }

    if (modo === 'A' && info.tieneAbo) {
      onSelectProducto({ cve_producto: prod.clave, cantidad: 1 });
      return;
    }

    onSelectProducto({ cve_producto: prod.clave, cantidad: 1 });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (productos.length > 0 ? Math.min(prev + 1, productos.length - 1) : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && productos[selectedIndex]) {
      e.preventDefault();
      seleccionar(productos[selectedIndex], 'P');
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Buscar Artículo [F2]" maxWidth="max-w-5xl">
      <div className="space-y-3" onKeyDown={handleKeyDown}>
        <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por Nombre % Gramaje o Presentación (ej: coca % 600, frijol % kilo, sabritas % 45g)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
            />
          </div>
          <span className="text-[11px] text-slate-400 shrink-0">
            Usa <code className="px-1 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono">%</code> para combinar nombre y gramaje
          </span>
        </div>

        <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="max-h-[55vh] overflow-y-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-500 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-10">
                <tr>
                  <th className="px-3 py-2.5">Clave</th>
                  <th className="px-3 py-2.5">Descripción / Nombre</th>
                  <th className="px-3 py-2.5 text-right">A (ABO)</th>
                  <th className="px-3 py-2.5 text-right">P (PIEZA)</th>
                  <th className="px-3 py-2.5 text-right">C (CAJA)</th>
                  <th className="px-3 py-2.5">Mayoreo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {loading ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-slate-400">
                      <Loader2 size={18} className="animate-spin inline mr-2" />
                      Buscando artículos...
                    </td>
                  </tr>
                ) : productos.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-10 text-center text-slate-400">
                      <Package size={24} className="mx-auto mb-1 opacity-40" />
                      No se encontraron artículos con ese criterio.
                    </td>
                  </tr>
                ) : (
                  productos.map((prod, idx) => {
                    const info = getProductoPreciosResumen(prod);
                    const stock = Number(prod.existencias?.[0]?.stock_actual ?? 0);
                    const isSelected = idx === selectedIndex;

                    return (
                      <tr
                        key={prod.clave}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`transition-colors ${
                          isSelected
                            ? 'bg-rose-50/70 dark:bg-slate-800/90'
                            : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        <td className="px-3 py-2.5 font-mono text-[11px] font-bold text-slate-700 dark:text-slate-300 align-top">
                          <div>{prod.codigo_interno}</div>
                          <div className={`text-[10px] mt-0.5 font-sans ${stock > 0 ? 'text-slate-400' : 'text-rose-500'}`}>
                            Stock: {stock}
                          </div>
                        </td>

                        <td
                          onClick={() => seleccionar(prod, 'P')}
                          className="px-3 py-2.5 cursor-pointer align-top"
                        >
                          <div className="font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                            <span>{prod.nombre}</span>
                            {prod.es_pesable && <Scale size={13} className="text-amber-500 shrink-0" title="Pesable" />}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {[prod.presentacion, prod.descripcion].filter(Boolean).join(' · ') || 'Sin presentación'}
                          </div>
                        </td>

                        {/* Precio A (ABO) */}
                        <td className="px-3 py-2.5 text-right align-top">
                          {info.tieneAbo && info.precioAbo !== null ? (
                            <button
                              type="button"
                              onClick={() => seleccionar(prod, 'A')}
                              className="px-2 py-1 rounded-lg bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 font-bold transition-colors"
                              title="Agregar por Abo / Granel"
                            >
                              ${info.precioAbo.toFixed(2)}
                              {prod.cve_unidad_fraccion && (
                                <span className="block text-[9px] font-normal">{prod.cve_unidad_fraccion}</span>
                              )}
                            </button>
                          ) : (
                            <span className="text-slate-300 dark:text-slate-600">—</span>
                          )}
                        </td>

                        {/* Precio P (PIEZA) */}
                        <td className="px-3 py-2.5 text-right align-top">
                          {info.precioPieza !== null ? (
                            <button
                              type="button"
                              onClick={() => seleccionar(prod, 'P')}
                              className="px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 font-bold transition-colors"
                              title="Agregar Pieza"
                            >
                              ${info.precioPieza.toFixed(2)}
                              <span className="block text-[9px] font-normal">{prod.cve_unidad_venta}</span>
                            </button>
                          ) : (
                            <span className="text-slate-300 dark:text-slate-600">—</span>
                          )}
                        </td>

                        {/* Precio C (CAJA) */}
                        <td className="px-3 py-2.5 text-right align-top">
                          {info.tieneCaja && info.precioCaja !== null ? (
                            <button
                              type="button"
                              onClick={() => seleccionar(prod, 'C')}
                              className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-bold transition-colors"
                              title={`Agregar Caja (x${info.factorCaja})`}
                            >
                              ${info.precioCaja.toFixed(2)}
                              <span className="block text-[9px] font-normal">Cja x{info.factorCaja}</span>
                            </button>
                          ) : (
                            <span className="text-slate-300 dark:text-slate-600">—</span>
                          )}
                        </td>

                        {/* Mayoreo */}
                        <td className="px-3 py-2.5 align-top">
                          {info.escalasMayoreo.length > 0 ? (
                            <div className="space-y-0.5">
                              <span className="inline-block px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold">
                                Sí tiene mayoreo
                              </span>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400">
                                {info.escalasMayoreo.map((m) => (
                                  <div key={m.clave}>
                                    ≥{Number(m.cantidad_minima)}: <strong>${Number(m.precio_publico).toFixed(2)}</strong>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <span className="text-[11px] text-slate-400">No</span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span>↑ / ↓ para navegar · Enter agrega Pieza · Clic en A, P o C agrega esa presentación</span>
          <span>ESC para cerrar</span>
        </div>
      </div>
    </Modal>
  );
};

export default BuscarProductoModal;
