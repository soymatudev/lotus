import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Search,
  Barcode,
  Plus,
  Minus,
  Trash2,
  PauseCircle,
  PlayCircle,
  CreditCard,
  User,
  ShoppingCart,
  Printer,
  CheckCircle2,
  Receipt,
  Scale,
} from 'lucide-react';
import { PosService } from '../services/posService';
import CobroModal from '../components/CobroModal';
import Modal from '../../../shared/components/Modal';
import Button from '../../../shared/components/Button';
import { useUI } from '../../../shared/context/UIContext';
import { imprimirTicketVenta } from '../../../shared/utils/thermalPrint';
import { Alerts } from '../../../shared/services/Alerts';

const PosPage = () => {
  const { activeEmpresa } = useUI();
  const barcodeInputRef = useRef(null);

  const [cajas, setCajas] = useState([]);
  const [selectedCajaId, setSelectedCajaId] = useState('');
  const [turnoActivo, setTurnoActivo] = useState(null);
  const [ticketActivo, setTicketActivo] = useState(null);
  const [ticketsEnEspera, setTicketsEnEspera] = useState([]);
  const [terminales, setTerminales] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [listasPrecios, setListasPrecios] = useState([]);

  const [codigoInput, setCodigoInput] = useState('');
  const [cantidadInput, setCantidadInput] = useState('1');
  const [resultadosBusqueda, setResultadosBusqueda] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyItem, setBusyItem] = useState(false);

  // Modales
  const [isCobroOpen, setCobroOpen] = useState(false);
  const [isPausadosOpen, setPausadosOpen] = useState(false);
  const [isAbrirTurnoOpen, setAbrirTurnoOpen] = useState(false);
  const [fondoInicial, setFondoInicial] = useState('1000');
  const [ultimaVenta, setUltimaVenta] = useState(null);

  const cajaActual = cajas.find((c) => String(c.clave) === String(selectedCajaId));

  const cargarEstadoInicial = useCallback(async () => {
    setLoading(true);
    try {
      const [cajasData, termData, cliData, listasData] = await Promise.all([
        PosService.getCajas(),
        PosService.getTerminales(),
        PosService.buscarClientes(),
        PosService.getListasPrecios(),
      ]);
      const listCajas = Array.isArray(cajasData) ? cajasData : [];
      setCajas(listCajas);
      setTerminales(Array.isArray(termData) ? termData : []);
      setClientes(Array.isArray(cliData) ? cliData : []);
      setListasPrecios(Array.isArray(listasData) ? listasData : []);

      if (listCajas.length > 0) {
        const cajaInit = listCajas[0];
        setSelectedCajaId(String(cajaInit.clave));
        await cargarTurnoYTickets(cajaInit.clave);
      }
    } catch (err) {
      Alerts.showError('Error POS', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const cargarTurnoYTickets = async (cajaId) => {
    const turno = await PosService.getTurnoActivo(cajaId);
    setTurnoActivo(turno);

    if (turno) {
      const tkts = await PosService.getTickets({ cve_turno: turno.clave });
      const abiertos = (tkts || []).filter((t) => t.estatus_ticket === 'ABIERTO');
      const pausados = (tkts || []).filter((t) => ['PAUSADO', 'COTIZACION'].includes(t.estatus_ticket));
      setTicketsEnEspera(pausados);

      if (abiertos.length > 0) {
        setTicketActivo(abiertos[0]);
      } else {
        const nuevo = await PosService.crearTicket({ cve_caja: cajaId });
        setTicketActivo(nuevo);
      }

      const prods = await PosService.buscarProductos('', turno.caja?.cve_almacen_venta);
      setResultadosBusqueda(Array.isArray(prods) ? prods.slice(0, 12) : []);
    } else {
      setTicketActivo(null);
      setTicketsEnEspera([]);
    }
  };

  useEffect(() => {
    cargarEstadoInicial();
  }, [cargarEstadoInicial]);

  // Atajos de teclado POS
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'F2') {
        e.preventDefault();
        barcodeInputRef.current?.focus();
      } else if (e.key === 'F12' && ticketActivo?.partidas?.length > 0 && turnoActivo) {
        e.preventDefault();
        setCobroOpen(true);
      } else if (e.key === 'F8') {
        e.preventDefault();
        setPausadosOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [ticketActivo, turnoActivo]);

  const handleBuscarRapido = async (texto) => {
    setCodigoInput(texto);
    if (!turnoActivo) return;
    try {
      const prods = await PosService.buscarProductos(texto, turnoActivo.caja?.cve_almacen_venta);
      setResultadosBusqueda(Array.isArray(prods) ? prods.slice(0, 12) : []);
    } catch {
      // ignorar
    }
  };

  const handleEscanearOAgregar = async (e) => {
    e?.preventDefault();
    if (!ticketActivo || !codigoInput.trim()) return;

    let raw = codigoInput.trim();
    let cant = Number(cantidadInput) || 1;
    // Soporte sintaxis rápida "5*7501055300075"
    if (raw.includes('*')) {
      const [mult, cod] = raw.split('*');
      if (!isNaN(Number(mult)) && cod) {
        cant = Number(mult);
        raw = cod.trim();
      }
    }

    setBusyItem(true);
    try {
      const updated = await PosService.agregarItem(ticketActivo.clave, {
        codigo: raw,
        cantidad: cant,
      });
      setTicketActivo(updated);
      setCodigoInput('');
      setCantidadInput('1');
      barcodeInputRef.current?.focus();
    } catch (err) {
      Alerts.showError('Producto no agregado', err.message);
    } finally {
      setBusyItem(false);
    }
  };

  const handleClickProducto = async (prod) => {
    if (!ticketActivo) return;
    setBusyItem(true);
    try {
      const updated = await PosService.agregarItem(ticketActivo.clave, {
        cve_producto: prod.clave,
        cantidad: Number(cantidadInput) || 1,
      });
      setTicketActivo(updated);
      setCantidadInput('1');
      barcodeInputRef.current?.focus();
    } catch (err) {
      Alerts.showError('Error', err.message);
    } finally {
      setBusyItem(false);
    }
  };

  const handleCambiarCantidad = async (partida, nuevaCant) => {
    setBusyItem(true);
    try {
      const updated = await PosService.actualizarItem(ticketActivo.clave, partida.clave, {
        cantidad: Number(nuevaCant),
      });
      setTicketActivo(updated);
    } catch (err) {
      Alerts.showError('Error', err.message);
    } finally {
      setBusyItem(false);
    }
  };

  const handlePausarTicket = async (estatus = 'PAUSADO') => {
    if (!ticketActivo || ticketActivo.partidas.length === 0) return;
    try {
      await PosService.actualizarCabecera(ticketActivo.clave, { estatus_ticket: estatus });
      await cargarTurnoYTickets(selectedCajaId);
      Alerts.showSuccess(
        estatus === 'COTIZACION' ? 'Cotización guardada' : 'Ticket en espera',
        'Puedes recuperarlo desde "En Espera (F8)".'
      );
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  const handleRecuperarTicket = async (tkt) => {
    try {
      if (ticketActivo && ticketActivo.partidas?.length > 0) {
        await PosService.actualizarCabecera(ticketActivo.clave, { estatus_ticket: 'PAUSADO' });
      }
      const recuperado = await PosService.actualizarCabecera(tkt.clave, { estatus_ticket: 'ABIERTO' });
      setTicketActivo(recuperado);
      const tkts = await PosService.getTickets({ cve_turno: turnoActivo.clave });
      setTicketsEnEspera((tkts || []).filter((t) => ['PAUSADO', 'COTIZACION'].includes(t.estatus_ticket)));
      setPausadosOpen(false);
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  const handleAbrirTurno = async (e) => {
    e.preventDefault();
    try {
      await PosService.abrirTurno({
        cve_caja: Number(selectedCajaId),
        fondo_inicial: Number(fondoInicial) || 0,
      });
      setAbrirTurnoOpen(false);
      await cargarTurnoYTickets(selectedCajaId);
      Alerts.showSuccess('Turno Abierto', 'Caja lista para operar.');
    } catch (err) {
      Alerts.showError('No se pudo abrir turno', err.message);
    }
  };

  const handleCobroExitoso = async (venta) => {
    setCobroOpen(false);
    setUltimaVenta(venta);
    await cargarTurnoYTickets(selectedCajaId);
    barcodeInputRef.current?.focus();
  };

  if (loading) {
    return <div className="p-8 text-center text-sm text-slate-500">Cargando Punto de Venta...</div>;
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8.5rem)] gap-3">
      {/* Barra superior POS */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <ShoppingCart size={18} className="text-rose-600" />
            <span className="font-bold text-sm text-slate-900 dark:text-slate-100">Punto de Venta</span>
          </div>
          <select
            value={selectedCajaId}
            onChange={(e) => {
              setSelectedCajaId(e.target.value);
              cargarTurnoYTickets(e.target.value);
            }}
            className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
          >
            {cajas.map((c) => (
              <option key={c.clave} value={c.clave}>
                {c.nombre} ({c.almacen_venta?.nombre})
              </option>
            ))}
          </select>
          {turnoActivo ? (
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300">
              Turno #{turnoActivo.clave} · {ticketActivo?.folio_ticket}
            </span>
          ) : (
            <Button onClick={() => setAbrirTurnoOpen(true)}>Abrir Turno en {cajaActual?.codigo}</Button>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setPausadosOpen(true)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold flex items-center gap-1.5"
          >
            <PlayCircle size={14} className="text-amber-500" />
            En Espera ({ticketsEnEspera.length}) <span className="text-[10px] text-slate-400">[F8]</span>
          </button>
          {ultimaVenta && (
            <button
              type="button"
              onClick={() => imprimirTicketVenta(ultimaVenta, activeEmpresa)}
              className="px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 font-semibold flex items-center gap-1.5"
            >
              <Printer size={14} /> Reimprimir {ultimaVenta.folio_venta}
            </button>
          )}
        </div>
      </div>

      {!turnoActivo ? (
        <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center p-8 text-center">
          <Receipt size={44} className="text-rose-500 mb-3" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Caja sin Turno Abierto</h2>
          <p className="text-xs text-slate-500 max-w-md mt-1 mb-4">
            Para comenzar a escanear y cobrar productos en {cajaActual?.nombre || 'esta caja'}, abre un turno indicando el fondo inicial.
          </p>
          <Button onClick={() => setAbrirTurnoOpen(true)}>Abrir Turno Ahora</Button>
        </div>
      ) : (
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 min-h-0">
          {/* Columna Izquierda: Escáner + Catálogo Rápido */}
          {/*<div className="lg:col-span-5 flex flex-col gap-3 min-h-0">


            Grid de productos 
            <div className="flex-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 overflow-y-auto">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                Catálogo Rápido ({resultadosBusqueda.length})
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {resultadosBusqueda.map((prod) => {
                  const precioPublico = prod.precios?.[0]?.precio_publico || 0;
                  const stock = prod.existencias?.[0]?.stock_actual ?? 0;
                  return (
                    <button
                      key={prod.clave}
                      type="button"
                      onClick={() => handleClickProducto(prod)}
                      className="text-left p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-rose-400 hover:bg-rose-50/40 dark:hover:bg-slate-800 transition-all"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-100 line-clamp-2">
                          {prod.nombre}
                        </span>
                        {prod.es_pesable && <Scale size={13} className="text-amber-500 shrink-0" title="Pesable kg" />}
                      </div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">{prod.codigo_interno}</div>
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-sm font-bold text-rose-600">${Number(precioPublico).toFixed(2)}</span>
                        <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${Number(stock) > 0 ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300' : 'bg-rose-50 text-rose-600'}`}>
                          Stock: {Number(stock)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>*
          </div>*/}

          {/* Columna Derecha: Carrito Activo + Totales + Acciones */}
          <div className="lg:col-span-12 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col min-h-0">
            {/* Cabecera Cliente y Lista */}

            <form
              onSubmit={handleEscanearOAgregar}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3 space-y-2"
            >
              <div className="flex gap-2">
                <div className="w-20">
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">Cant.</label>
                  <input
                    type="number"
                    step="0.001"
                    min="0.001"
                    value={cantidadInput}
                    onChange={(e) => setCantidadInput(e.target.value)}
                    className="w-full px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold text-center"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-[10px] font-bold uppercase text-slate-400 mb-1">
                    Escanear Código / Buscar Producto [F2]
                  </label>
                  <div className="relative">
                    <Barcode size={16} className="absolute left-3 top-2.5 text-slate-400" />
                    <input
                      ref={barcodeInputRef}
                      type="text"
                      autoFocus
                      value={codigoInput}
                      onChange={(e) => handleBuscarRapido(e.target.value)}
                      placeholder="Código, nombre o cant*código..."
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-2 focus:ring-rose-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="self-end">
                  <Button type="submit" disabled={busyItem || !codigoInput.trim()}>
                    <Search size={15} />
                  </Button>
                </div>
              </div>
            </form>

            <div className="px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1.5 flex-1 min-w-[200px]">
                <User size={14} className="text-slate-400" />
                <select
                  value={ticketActivo?.cve_cliente || ''}
                  onChange={async (e) => {
                    const updated = await PosService.actualizarCabecera(ticketActivo.clave, {
                      cve_cliente: e.target.value ? Number(e.target.value) : null,
                    });
                    setTicketActivo(updated);
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
                >
                  <option value="">Público en General</option>
                  {clientes.map((c) => (
                    <option key={c.clave} value={c.clave}>
                      {c.razon_social} ({c.rfc})
                    </option>
                  ))}
                </select>
              </div>
              <select
                value={ticketActivo?.cve_lista_precio || ''}
                onChange={async (e) => {
                  const updated = await PosService.actualizarCabecera(ticketActivo.clave, {
                    cve_lista_precio: e.target.value ? Number(e.target.value) : null,
                  });
                  setTicketActivo(updated);
                }}
                className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium"
              >
                <option value="">Lista Automática (Escala)</option>
                {listasPrecios.map((l) => (
                  <option key={l.clave} value={l.clave}>
                    {l.nombre}
                  </option>
                ))}
              </select>
            </div>

            {/* Tabla de partidas */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
              {(!ticketActivo?.partidas || ticketActivo.partidas.length === 0) ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8">
                  <Barcode size={36} className="mb-2 opacity-40" />
                  <p className="text-xs">Escanea un código de barras o selecciona un producto del catálogo.</p>
                </div>
              ) : (
                ticketActivo.partidas.map((item) => (
                  <div key={item.clave} className="px-4 py-2.5 flex items-center justify-between gap-3 hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-xs text-slate-900 dark:text-slate-100 truncate">
                        {item.producto?.nombre}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 mt-0.5">
                        <span>${Number(item.precio_unitario).toFixed(2)} c/u</span>
                        <span className="px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold">
                          {item.presentacion}
                        </span>
                        {item.lista_precio && (
                          <span className="px-1.5 py-0.2 rounded bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-300 text-[10px] font-semibold">
                            {item.lista_precio.nombre}
                          </span>
                        )}
                        {Number(item.descuento_linea) > 0 && (
                          <span className="text-emerald-600 font-semibold">-${Number(item.descuento_linea).toFixed(2)}</span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCambiarCantidad(item, Number(item.cantidad) - 1)}
                        className="p-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-12 text-center text-xs font-bold">
                        {Number(item.cantidad).toFixed(item.producto?.es_pesable ? 3 : 0)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCambiarCantidad(item, Number(item.cantidad) + 1)}
                        className="p-1 rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <div className="w-20 text-right font-bold text-sm text-slate-900 dark:text-slate-100">
                      ${Number(item.total).toFixed(2)}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCambiarCantidad(item, 0)}
                      className="p-1.5 text-slate-400 hover:text-rose-600"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Totales y Cobro */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 space-y-3">
              <div className="grid grid-cols-4 gap-2 text-xs">
                <div>
                  <span className="text-slate-500">Subtotal:</span>{' '}
                  <strong className="text-slate-800 dark:text-slate-200">${Number(ticketActivo?.subtotal || 0).toFixed(2)}</strong>
                </div>
                <div>
                  <span className="text-slate-500">Desc:</span>{' '}
                  <strong className="text-emerald-600">-${Number(ticketActivo?.descuento || 0).toFixed(2)}</strong>
                </div>
                <div>
                  <span className="text-slate-500">IVA:</span>{' '}
                  <strong className="text-slate-800 dark:text-slate-200">${Number(ticketActivo?.impuesto_iva || 0).toFixed(2)}</strong>
                </div>
                <div>
                  <span className="text-slate-500">IEPS:</span>{' '}
                  <strong className="text-slate-800 dark:text-slate-200">${Number(ticketActivo?.impuesto_ieps || 0).toFixed(2)}</strong>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => handlePausarTicket('PAUSADO')}
                    disabled={!ticketActivo?.partidas?.length}
                  >
                    <PauseCircle size={15} /> Pausar
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => handlePausarTicket('COTIZACION')}
                    disabled={!ticketActivo?.partidas?.length}
                  >
                    Cotización
                  </Button>
                </div>

                <button
                  type="button"
                  disabled={!ticketActivo?.partidas?.length}
                  onClick={() => setCobroOpen(true)}
                  className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white font-bold text-base flex items-center gap-3 shadow-sm transition-all"
                >
                  <CreditCard size={18} />
                  <span>COBRAR ${Number(ticketActivo?.total || 0).toFixed(2)}</span>
                  <span className="text-[11px] bg-rose-700 px-2 py-0.5 rounded">[F12]</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Cobro Mixto + Terminales */}
      <CobroModal
        isOpen={isCobroOpen}
        onClose={() => setCobroOpen(false)}
        ticket={ticketActivo}
        terminales={terminales}
        onCobroExitoso={handleCobroExitoso}
      />

      {/* Modal Tickets en Espera / Cotizaciones */}
      <Modal isOpen={isPausadosOpen} onClose={() => setPausadosOpen(false)} title="Tickets en Espera y Cotizaciones" maxWidth="max-w-xl">
        {ticketsEnEspera.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-6">No hay tickets pausados ni cotizaciones en este turno.</p>
        ) : (
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {ticketsEnEspera.map((t) => (
              <div key={t.clave} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900 dark:text-slate-100">
                    {t.folio_ticket}{' '}
                    <span className="ml-1 px-2 py-0.5 rounded text-[10px] bg-amber-50 text-amber-700">{t.estatus_ticket}</span>
                  </div>
                  <div className="text-slate-500 mt-0.5">
                    {t.partidas?.length || 0} partida(s) · Total: <strong>${Number(t.total).toFixed(2)}</strong>
                  </div>
                </div>
                <Button onClick={() => handleRecuperarTicket(t)}>Recuperar</Button>
              </div>
            ))}
          </div>
        )}
      </Modal>

      {/* Modal Abrir Turno */}
      <Modal isOpen={isAbrirTurnoOpen} onClose={() => setAbrirTurnoOpen(false)} title="Abrir Turno de Caja">
        <form onSubmit={handleAbrirTurno} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Fondo Inicial en Efectivo ($)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              value={fondoInicial}
              onChange={(e) => setFondoInicial(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-base font-bold"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setAbrirTurnoOpen(false)}>Cancelar</Button>
            <Button type="submit">
              <CheckCircle2 size={14} /> Confirmar Apertura
            </Button>
          </div>
        </form>
      </Modal>

      {/* Confirmación rápida post-venta */}
      <Modal isOpen={Boolean(ultimaVenta)} onClose={() => setUltimaVenta(null)} title="Venta Registrada">
        {ultimaVenta && (
          <div className="space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 size={28} />
            </div>
            <div>
              <div className="text-xs text-slate-500">Folio de Venta</div>
              <div className="text-xl font-bold text-slate-900 dark:text-slate-100">{ultimaVenta.folio_venta}</div>
            </div>
            <div className="grid grid-cols-2 gap-3 bg-slate-50 dark:bg-slate-800 p-3 rounded-xl text-xs">
              <div>
                <div className="text-slate-500">Total Cobrado</div>
                <div className="text-lg font-bold">${Number(ultimaVenta.total).toFixed(2)}</div>
              </div>
              <div>
                <div className="text-slate-500">Cambio Entregado</div>
                <div className="text-lg font-bold text-emerald-600">${Number(ultimaVenta.cambio_entregado).toFixed(2)}</div>
              </div>
            </div>
            <div className="flex justify-center gap-2">
              <Button variant="outline" onClick={() => setUltimaVenta(null)}>Continuar Vendiendo</Button>
              <Button onClick={() => imprimirTicketVenta(ultimaVenta, activeEmpresa)}>
                <Printer size={14} /> Imprimir Ticket
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default PosPage;
