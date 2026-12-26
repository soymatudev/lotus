import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../../shared/services/ApiClient';
import { Alerts } from '../../../shared/services/Alerts';
import Button from '../../../shared/components/Button';
import Modal from '../../../shared/components/Modal';
import { Receipt, Lock, Unlock, ArrowDownCircle, ArrowUpCircle, Calculator, RefreshCw, AlertTriangle, Settings, CreditCard } from 'lucide-react';

const CajaTurnosPage = () => {
  const [cajas, setCajas] = useState([]);
  const [terminales, setTerminales] = useState([]);
  const [almacenes, setAlmacenes] = useState([]);
  const [selectedCajaId, setSelectedCajaId] = useState('');
  const [turnoActivo, setTurnoActivo] = useState(null);
  const [corteX, setCorteX] = useState(null);
  const [denominaciones, setDenominaciones] = useState([]);
  const [historial, setHistorial] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isConfigCajaOpen, setConfigCajaOpen] = useState(false);
  const [cajaForm, setCajaForm] = useState({
    clave: null,
    codigo: '',
    nombre: '',
    cve_almacen_venta: '',
    cve_terminal_default: '',
    limite_efectivo_aviso: '10000',
    permite_credito: false,
  });

  const [isAbrirOpen, setAbrirOpen] = useState(false);
  const [fondoInicial, setFondoInicial] = useState('1000');

  const [isMovOpen, setMovOpen] = useState(false);
  const [movForm, setMovForm] = useState({ tipo: 'RETIRO', monto: '', concepto: '' });

  const [isCerrarOpen, setCerrarOpen] = useState(false);
  const [conteoDenom, setConteoDenom] = useState({});
  const [efectivoCierreManual, setEfectivoCierreManual] = useState('');

  const cargarTodo = useCallback(async () => {
    setLoading(true);
    try {
      const [cajasRes, denRes, histRes, termRes, almRes] = await Promise.all([
        api.get('/caja'),
        api.get('/caja/denominaciones'),
        api.get('/caja/turnos?page=1&pageSize=15'),
        api.get('/terminales'),
        api.get('/almacenes'),
      ]);
      const list = Array.isArray(cajasRes) ? cajasRes : [];
      setCajas(list);
      setTerminales(Array.isArray(termRes) ? termRes : []);
      setAlmacenes(Array.isArray(almRes) ? almRes : []);
      setDenominaciones(Array.isArray(denRes) ? denRes : []);
      setHistorial(histRes?.turnos || []);

      const targetId = selectedCajaId || (list[0]?.clave ? String(list[0].clave) : '');
      if (targetId) {
        setSelectedCajaId(targetId);
        const turno = await api.get(`/caja/turno-activo?cve_caja=${targetId}`);
        setTurnoActivo(turno);
        if (turno) {
          const cx = await api.get(`/caja/turnos/${turno.clave}/corte-x`);
          setCorteX(cx);
        } else {
          setCorteX(null);
        }
      }
    } catch (err) {
      Alerts.showError('Error', err.message);
    } finally {
      setLoading(false);
    }
  }, [selectedCajaId]);

  useEffect(() => {
    cargarTodo();
  }, [cargarTodo]);

  const cajaSeleccionada = cajas.find((c) => String(c.clave) === String(selectedCajaId));

  const abrirConfigCaja = (nueva = false) => {
    if (nueva || !cajaSeleccionada) {
      setCajaForm({
        clave: null,
        codigo: `CAJA-0${cajas.length + 1}`,
        nombre: `Caja Mostrador ${cajas.length + 1}`,
        cve_almacen_venta: almacenes[0]?.clave || '',
        cve_terminal_default: terminales.find((t) => t.activo)?.clave || '',
        limite_efectivo_aviso: '10000',
        permite_credito: false,
      });
    } else {
      setCajaForm({
        clave: cajaSeleccionada.clave,
        codigo: cajaSeleccionada.codigo || '',
        nombre: cajaSeleccionada.nombre || '',
        cve_almacen_venta: cajaSeleccionada.cve_almacen_venta || '',
        cve_terminal_default: cajaSeleccionada.cve_terminal_default || '',
        limite_efectivo_aviso: String(cajaSeleccionada.limite_efectivo_aviso || 10000),
        permite_credito: Boolean(cajaSeleccionada.permite_credito),
      });
    }
    setConfigCajaOpen(true);
  };

  const handleGuardarCaja = async (e) => {
    e.preventDefault();
    const payload = {
      cve_sucursal: cajaSeleccionada?.cve_sucursal || 101,
      codigo: cajaForm.codigo,
      nombre: cajaForm.nombre,
      cve_almacen_venta: Number(cajaForm.cve_almacen_venta),
      cve_terminal_default: cajaForm.cve_terminal_default ? Number(cajaForm.cve_terminal_default) : null,
      limite_efectivo_aviso: Number(cajaForm.limite_efectivo_aviso) || 10000,
      permite_credito: Boolean(cajaForm.permite_credito),
    };
    try {
      if (cajaForm.clave) {
        await api.put(`/caja/${cajaForm.clave}`, payload);
        Alerts.showSuccess('Caja Actualizada', 'La terminal por defecto y configuración de caja fueron guardadas.');
      } else {
        const created = await api.post('/caja', payload);
        setSelectedCajaId(String(created.clave));
        Alerts.showSuccess('Caja Creada', 'Nueva caja registrada correctamente.');
      }
      setConfigCajaOpen(false);
      cargarTodo();
    } catch (err) {
      Alerts.showError('Error al guardar caja', err.message);
    }
  };

  const handleAbrirTurno = async (e) => {
    e.preventDefault();
    try {
      await api.post('/caja/turnos/abrir', {
        cve_caja: Number(selectedCajaId),
        fondo_inicial: Number(fondoInicial) || 0,
      });
      setAbrirOpen(false);
      Alerts.showSuccess('Turno Abierto', 'El turno ha sido abierto correctamente.');
      cargarTodo();
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  const handleRegistrarMovimiento = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/caja/turnos/${turnoActivo.clave}/movimiento`, {
        tipo: movForm.tipo,
        monto: Number(movForm.monto),
        concepto: movForm.concepto,
      });
      setMovOpen(false);
      setMovForm({ tipo: 'RETIRO', monto: '', concepto: '' });
      Alerts.showSuccess('Movimiento Registrado', 'Se actualizó el saldo del turno.');
      cargarTodo();
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  const totalPorDenominaciones = denominaciones.reduce((acc, d) => {
    const qty = Number(conteoDenom[d.clave] || 0);
    return acc + Number(d.valor) * qty;
  }, 0);

  const handleCerrarTurno = async (e) => {
    e.preventDefault();
    const totalContado =
      efectivoCierreManual !== '' ? Number(efectivoCierreManual) : Number(totalPorDenominaciones.toFixed(2));
    try {
      const res = await api.post(`/caja/turnos/${turnoActivo.clave}/cerrar`, {
        total_efectivo_cierre: totalContado,
        forzar_cierre: true,
      });
      setCerrarOpen(false);
      setConteoDenom({});
      setEfectivoCierreManual('');
      Alerts.showSuccess(
        'Corte Z Completado',
        `Esperado: $${Number(res.efectivo_esperado).toFixed(2)} | Diferencia: $${Number(res.diferencia_cierre).toFixed(2)}`
      );
      cargarTodo();
    } catch (err) {
      Alerts.showError('No se pudo cerrar', err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 flex items-center justify-center">
            <Receipt size={18} />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 dark:text-slate-100">Turnos y Cortes de Caja (X / Z)</h1>
            <p className="text-xs text-slate-500 flex flex-wrap items-center gap-2">
              <span>Control de fondo inicial, retiros parciales, arqueo y cierres</span>
              {cajaSeleccionada?.terminal_default && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-[11px]">
                  <CreditCard size={11} className="text-rose-500" />
                  Terminal default: {cajaSeleccionada.terminal_default.nombre}
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedCajaId}
            onChange={(e) => setSelectedCajaId(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
          >
            {cajas.map((c) => (
              <option key={c.clave} value={c.clave}>{c.nombre}</option>
            ))}
          </select>
          <Button variant="secondary" onClick={() => abrirConfigCaja(false)} disabled={!cajaSeleccionada}>
            <Settings size={14} /> Configurar Caja / Terminal
          </Button>
          <Button variant="outline" onClick={() => abrirConfigCaja(true)}>
            + Nueva Caja
          </Button>
          <Button variant="outline" onClick={cargarTodo}>
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </Button>
        </div>
      </div>

      {/* Turno Activo */}
      {turnoActivo && corteX ? (
        <div className="space-y-4">
          {corteX.resumen?.alerta_limite_efectivo && (
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs flex items-center gap-2">
              <AlertTriangle size={16} />
              <span>
                El efectivo en caja (${Number(corteX.resumen.efectivo_esperado).toFixed(2)}) superó el límite configurado (${Number(corteX.resumen.limite_efectivo_aviso).toFixed(2)}). Se recomienda realizar un retiro parcial.
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <div className="text-[11px] text-slate-500 uppercase font-semibold">Fondo Inicial</div>
              <div className="text-xl font-bold mt-1">${Number(turnoActivo.fondo_inicial).toFixed(2)}</div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <div className="text-[11px] text-slate-500 uppercase font-semibold">Ventas Efectivo</div>
              <div className="text-xl font-bold text-emerald-600 mt-1">${Number(turnoActivo.total_efectivo_ventas).toFixed(2)}</div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <div className="text-[11px] text-slate-500 uppercase font-semibold">Ventas Tarjeta</div>
              <div className="text-xl font-bold text-blue-600 mt-1">${Number(turnoActivo.total_tarjeta_ventas).toFixed(2)}</div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <div className="text-[11px] text-slate-500 uppercase font-semibold">Retiros / Devol.</div>
              <div className="text-xl font-bold text-rose-600 mt-1">
                -${(Number(turnoActivo.total_retiros) + Number(turnoActivo.total_devoluciones)).toFixed(2)}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900 rounded-xl p-4">
              <div className="text-[11px] text-rose-600 uppercase font-bold">Efectivo Esperado</div>
              <div className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                ${Number(corteX.resumen.efectivo_esperado).toFixed(2)}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" onClick={() => { setMovForm({ tipo: 'INGRESO', monto: '', concepto: '' }); setMovOpen(true); }}>
              <ArrowUpCircle size={15} className="text-emerald-600" /> Registrar Ingreso / Dotación
            </Button>
            <Button variant="secondary" onClick={() => { setMovForm({ tipo: 'RETIRO', monto: '', concepto: '' }); setMovOpen(true); }}>
              <ArrowDownCircle size={15} className="text-rose-600" /> Registrar Retiro / Gasto
            </Button>
            <Button onClick={() => setCerrarOpen(true)}>
              <Lock size={15} /> Realizar Corte Z (Cerrar Turno)
            </Button>
          </div>

          {/* Movimientos y Pagos Corte X */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase text-slate-500 mb-3">Desglose por Método de Pago (Corte X)</h3>
              {corteX.estadisticas.pagos_por_metodo.length === 0 ? (
                <p className="text-xs text-slate-400 py-4 text-center">Sin cobros registrados en este turno.</p>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                  {corteX.estadisticas.pagos_por_metodo.map((pm) => (
                    <div key={pm.metodo_pago} className="py-2 flex justify-between">
                      <span className="font-semibold">{pm.metodo_pago.replace('_', ' ')} ({pm.cantidad_pagos})</span>
                      <span className="font-bold">${Number(pm.total).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <h3 className="text-xs font-bold uppercase text-slate-500 mb-3">Movimientos de Caja Chica</h3>
              <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs max-h-56 overflow-y-auto">
                {(turnoActivo.movimientos_caja || []).map((m) => (
                  <div key={m.clave} className="py-2 flex justify-between">
                    <div>
                      <span className="font-bold">{m.tipo}</span> · <span className="text-slate-500">{m.concepto}</span>
                    </div>
                    <span className={`font-bold ${m.tipo === 'RETIRO' || m.tipo === 'GASTO' ? 'text-rose-600' : 'text-emerald-600'}`}>
                      ${Number(m.monto).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center">
          <Unlock size={36} className="mx-auto text-slate-400 mb-2" />
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">No hay turno abierto en la caja seleccionada</p>
          <div className="mt-4 inline-block">
            <Button onClick={() => setAbrirOpen(true)}>Abrir Turno</Button>
          </div>
        </div>
      )}

      {/* Historial de Turnos */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
        <h3 className="text-xs font-bold uppercase text-slate-500 mb-3">Historial de Turnos y Cortes</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="py-2">Turno</th>
                <th>Caja</th>
                <th>Cajero</th>
                <th>Apertura</th>
                <th>Fondo</th>
                <th>Cierre Físico</th>
                <th>Diferencia</th>
                <th>Estatus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {historial.map((t) => (
                <tr key={t.clave}>
                  <td className="py-2 font-bold">#{t.clave}</td>
                  <td>{t.caja?.nombre}</td>
                  <td>{t.usuario?.nombre_completo || t.usuario?.username}</td>
                  <td>{new Date(t.fecha_apertura).toLocaleString('es-MX')}</td>
                  <td>${Number(t.fondo_inicial).toFixed(2)}</td>
                  <td>{t.total_efectivo_cierre !== null ? `$${Number(t.total_efectivo_cierre).toFixed(2)}` : '-'}</td>
                  <td className={Number(t.diferencia_cierre || 0) < 0 ? 'text-rose-600 font-bold' : 'text-emerald-600 font-bold'}>
                    {t.diferencia_cierre !== null ? `$${Number(t.diferencia_cierre).toFixed(2)}` : '-'}
                  </td>
                  <td>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${t.estatus === 'ABIERTO' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                      {t.estatus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Abrir Turno */}
      <Modal isOpen={isAbrirOpen} onClose={() => setAbrirOpen(false)} title="Abrir Turno de Caja">
        <form onSubmit={handleAbrirTurno} className="space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Fondo Inicial ($)</label>
            <input
              type="number"
              step="0.01"
              value={fondoInicial}
              onChange={(e) => setFondoInicial(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setAbrirOpen(false)}>Cancelar</Button>
            <Button type="submit">Abrir Turno</Button>
          </div>
        </form>
      </Modal>

      {/* Modal Movimiento de Caja */}
      <Modal isOpen={isMovOpen} onClose={() => setMovOpen(false)} title="Movimiento de Caja Chica">
        <form onSubmit={handleRegistrarMovimiento} className="space-y-3">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Tipo</label>
            <select
              value={movForm.tipo}
              onChange={(e) => setMovForm((p) => ({ ...p, tipo: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-semibold"
            >
              <option value="RETIRO">Retiro Parcial</option>
              <option value="GASTO">Gasto de Caja</option>
              <option value="PAGO_PROVEEDOR">Pago a Proveedor</option>
              <option value="INGRESO">Ingreso</option>
              <option value="DOTACION">Dotación</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Monto ($)</label>
            <input
              type="number"
              step="0.01"
              required
              value={movForm.monto}
              onChange={(e) => setMovForm((p) => ({ ...p, monto: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Concepto</label>
            <input
              type="text"
              required
              value={movForm.concepto}
              onChange={(e) => setMovForm((p) => ({ ...p, concepto: e.target.value }))}
              placeholder="Motivo del movimiento"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setMovOpen(false)}>Cancelar</Button>
            <Button type="submit">Guardar</Button>
          </div>
        </form>
      </Modal>

      {/* Modal Corte Z con Arqueo */}
      <Modal isOpen={isCerrarOpen} onClose={() => setCerrarOpen(false)} title="Arqueo y Cierre de Turno (Corte Z)" maxWidth="max-w-xl">
        <form onSubmit={handleCerrarTurno} className="space-y-4">
          <div className="text-xs bg-slate-50 dark:bg-slate-800 p-3 rounded-xl flex justify-between">
            <span>Efectivo esperado en sistema:</span>
            <strong className="text-sm">${Number(corteX?.resumen?.efectivo_esperado || 0).toFixed(2)}</strong>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-56 overflow-y-auto">
            {denominaciones.map((d) => (
              <div key={d.clave} className="flex items-center justify-between gap-2 p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs">
                <span className="font-semibold">{d.etiqueta}</span>
                <input
                  type="number"
                  min="0"
                  placeholder="0"
                  value={conteoDenom[d.clave] || ''}
                  onChange={(e) => setConteoDenom((prev) => ({ ...prev, [d.clave]: e.target.value }))}
                  className="w-16 px-2 py-1 rounded border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-right font-bold"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs bg-emerald-50 dark:bg-emerald-950/30 p-3 rounded-xl">
            <span className="flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
              <Calculator size={14} /> Suma por denominaciones:
            </span>
            <strong className="text-base text-emerald-700 dark:text-emerald-300">${totalPorDenominaciones.toFixed(2)}</strong>
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
              O capturar total físico directo ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={efectivoCierreManual}
              onChange={(e) => setEfectivoCierreManual(e.target.value)}
              placeholder={totalPorDenominaciones.toFixed(2)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm font-bold"
            />
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setCerrarOpen(false)}>Cancelar</Button>
            <Button type="submit">Cerrar Turno Definitivo</Button>
          </div>
        </form>
      </Modal>

      {/* Modal Configurar Caja y Terminal por Defecto */}
      <Modal
        isOpen={isConfigCajaOpen}
        onClose={() => setConfigCajaOpen(false)}
        title={cajaForm.clave ? `Configurar ${cajaForm.nombre}` : 'Nueva Caja POS'}
      >
        <form onSubmit={handleGuardarCaja} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Código</label>
              <input
                type="text"
                required
                value={cajaForm.codigo}
                onChange={(e) => setCajaForm((p) => ({ ...p, codigo: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Nombre</label>
              <input
                type="text"
                required
                value={cajaForm.nombre}
                onChange={(e) => setCajaForm((p) => ({ ...p, nombre: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold uppercase text-slate-500 mb-1">Terminal de Pago por Defecto</label>
            <select
              value={cajaForm.cve_terminal_default || ''}
              onChange={(e) => setCajaForm((p) => ({ ...p, cve_terminal_default: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold"
            >
              <option value="">Sin asignar (usar default global)</option>
              {terminales
                .filter((t) => t.activo)
                .map((t) => (
                  <option key={t.clave} value={t.clave}>
                    {t.nombre} ({t.proveedor?.nombre} - {t.modo_integracion})
                  </option>
                ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Almacén de Venta</label>
              <select
                required
                value={cajaForm.cve_almacen_venta}
                onChange={(e) => setCajaForm((p) => ({ ...p, cve_almacen_venta: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                {almacenes.map((a) => (
                  <option key={a.clave} value={a.clave}>{a.nombre}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Límite Aviso Efectivo ($)</label>
              <input
                type="number"
                step="0.01"
                value={cajaForm.limite_efectivo_aviso}
                onChange={(e) => setCajaForm((p) => ({ ...p, limite_efectivo_aviso: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>

          <label className="flex items-center gap-2 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={cajaForm.permite_credito}
              onChange={(e) => setCajaForm((p) => ({ ...p, permite_credito: e.target.checked }))}
            />
            <span>Permitir ventas a crédito en esta caja</span>
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setConfigCajaOpen(false)}>Cancelar</Button>
            <Button type="submit">Guardar Configuración</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CajaTurnosPage;
