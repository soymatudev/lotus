import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../../shared/services/ApiClient';
import { Alerts } from '../../../shared/services/Alerts';
import Button from '../../../shared/components/Button';
import Modal from '../../../shared/components/Modal';
import { imprimirVoucherTexto } from '../../../shared/utils/thermalPrint';
import { CreditCard, Plus, Wifi, Edit2, Trash2, Printer, RefreshCw } from 'lucide-react';

const TerminalesPage = () => {
  const [terminales, setTerminales] = useState([]);
  const [proveedores, setProveedores] = useState([]);
  const [transacciones, setTransacciones] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    cve_sucursal: 101,
    cve_proveedor: '',
    codigo: '',
    nombre: '',
    modo_integracion: 'MANUAL',
    device_id: '',
    ip_puerto: '',
    timeout_seg: 60,
    access_token: '',
    sandbox: true,
    permite_cashback: false,
    permite_msi: true,
    es_default: false,
    activo: true,
  });

  const cargarDatos = useCallback(async () => {
    setLoading(true);
    try {
      const [termRes, provRes, trxRes] = await Promise.all([
        api.get('/terminales'),
        api.get('/terminales/proveedores'),
        api.get('/terminales/transacciones?page=1&pageSize=20'),
      ]);
      setTerminales(Array.isArray(termRes) ? termRes : []);
      setProveedores(Array.isArray(provRes) ? provRes : []);
      setTransacciones(trxRes?.transacciones || []);
    } catch (err) {
      Alerts.showError('Error', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    cargarDatos();
  }, [cargarDatos]);

  const abrirModal = (term = null) => {
    if (term) {
      setEditing(term);
      setForm({
        cve_sucursal: term.cve_sucursal,
        cve_proveedor: term.cve_proveedor,
        codigo: term.codigo,
        nombre: term.nombre,
        modo_integracion: term.modo_integracion,
        device_id: term.device_id || '',
        ip_puerto: term.ip_puerto || '',
        timeout_seg: term.timeout_seg || 60,
        access_token: term.config_credenciales?.access_token || '',
        sandbox: term.config_credenciales?.sandbox !== false,
        permite_cashback: Boolean(term.permite_cashback),
        permite_msi: Boolean(term.permite_msi),
        es_default: Boolean(term.es_default),
        activo: Boolean(term.activo),
      });
    } else {
      setEditing(null);
      setForm({
        cve_sucursal: 101,
        cve_proveedor: proveedores[0]?.clave || '',
        codigo: '',
        nombre: '',
        modo_integracion: 'MANUAL',
        device_id: '',
        ip_puerto: '',
        timeout_seg: 60,
        access_token: '',
        sandbox: true,
        permite_cashback: false,
        permite_msi: true,
        es_default: false,
        activo: true,
      });
    }
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      cve_sucursal: Number(form.cve_sucursal),
      cve_proveedor: Number(form.cve_proveedor),
      codigo: form.codigo,
      nombre: form.nombre,
      modo_integracion: form.modo_integracion,
      device_id: form.device_id || null,
      ip_puerto: form.ip_puerto || null,
      timeout_seg: Number(form.timeout_seg) || 60,
      config_credenciales: {
        sandbox: Boolean(form.sandbox),
        ...(form.access_token ? { access_token: form.access_token } : {}),
      },
      permite_cashback: Boolean(form.permite_cashback),
      permite_msi: Boolean(form.permite_msi),
      es_default: Boolean(form.es_default),
      activo: Boolean(form.activo),
    };

    try {
      if (editing) {
        await api.put(`/terminales/${editing.clave}`, payload);
        Alerts.showSuccess('Actualizada', 'Terminal actualizada correctamente.');
      } else {
        await api.post('/terminales', payload);
        Alerts.showSuccess('Registrada', 'Terminal creada correctamente.');
      }
      setModalOpen(false);
      cargarDatos();
    } catch (err) {
      Alerts.showError('Error al guardar', err.message);
    }
  };

  const handleProbarConexion = async (term) => {
    try {
      const res = await api.post(`/terminales/${term.clave}/probar-conexion`, {});
      Alerts.showSuccess(res.conectado ? 'Conexión Exitosa' : 'Revisar Dispositivo', res.mensaje);
    } catch (err) {
      Alerts.showError('Error de conexión', err.message);
    }
  };

  const handleDelete = async (clave) => {
    const conf = await Alerts.confirmAction('¿Desactivar terminal?', 'No podrá usarse para nuevos cobros.');
    if (!conf.isConfirmed) return;
    try {
      await api.delete(`/terminales/${clave}`);
      cargarDatos();
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-5">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-600 flex items-center justify-center">
            <CreditCard size={18} />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 dark:text-slate-100">Terminales de Pago Generales y Mercado Pago</h1>
            <p className="text-xs text-slate-500">Configura terminales externas manuales, Mercado Pago Point y futuros adaptadores</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={cargarDatos}>
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          </Button>
          <Button onClick={() => abrirModal()}>
            <Plus size={14} /> Nueva Terminal
          </Button>
        </div>
      </div>

      {/* Tarjetas de Terminales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {terminales.map((t) => (
          <div key={t.clave} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {t.proveedor?.nombre}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mt-1.5">{t.nombre}</h3>
                  <div className="text-[11px] font-mono text-slate-400">{t.codigo} · {t.modo_integracion}</div>
                </div>
                {t.es_default && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-600">DEFAULT</span>
                )}
              </div>
              {t.device_id && (
                <div className="mt-2 text-[11px] text-slate-500 font-mono truncate">Device: {t.device_id}</div>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
              <button
                onClick={() => handleProbarConexion(t)}
                className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
              >
                <Wifi size={14} /> Probar Conexión
              </button>
              <div className="flex gap-1">
                <button onClick={() => abrirModal(t)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500">
                  <Edit2 size={14} />
                </button>
                <button onClick={() => handleDelete(t.clave)} className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bitácora de Transacciones */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4">
        <h3 className="text-xs font-bold uppercase text-slate-500 mb-3">Bitácora de Transacciones en Terminales</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <tr>
                <th className="py-2">Fecha</th>
                <th>Terminal</th>
                <th>Tipo</th>
                <th>Monto</th>
                <th>Autorización / Ref</th>
                <th>Tarjeta</th>
                <th>Estatus</th>
                <th className="text-right">Voucher</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {transacciones.map((trx) => (
                <tr key={trx.clave}>
                  <td className="py-2 text-slate-500">{new Date(trx.fecha_hora).toLocaleString('es-MX')}</td>
                  <td className="font-semibold">{trx.terminal?.nombre}</td>
                  <td>{trx.tipo_operacion}</td>
                  <td className="font-bold">${Number(trx.monto).toFixed(2)}</td>
                  <td className="font-mono text-[11px]">{trx.codigo_autorizacion || trx.referencia_externa || '-'}</td>
                  <td>{trx.marca_tarjeta || ''} {trx.ultimos_4_digitos ? `****${trx.ultimos_4_digitos}` : ''}</td>
                  <td>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      trx.estatus === 'APROBADA' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                    }`}>
                      {trx.estatus}
                    </span>
                  </td>
                  <td className="text-right">
                    {trx.voucher_texto && (
                      <button
                        onClick={() => imprimirVoucherTexto(trx.voucher_texto)}
                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                      >
                        <Printer size={14} />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Terminal */}
      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Terminal' : 'Nueva Terminal de Pago'}>
        <form onSubmit={handleSave} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Proveedor</label>
              <select
                value={form.cve_proveedor}
                onChange={(e) => setForm((p) => ({ ...p, cve_proveedor: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                {proveedores.map((pr) => (
                  <option key={pr.clave} value={pr.clave}>{pr.nombre}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Modo Integración</label>
              <select
                value={form.modo_integracion}
                onChange={(e) => setForm((p) => ({ ...p, modo_integracion: e.target.value }))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="MANUAL">MANUAL (Externa General)</option>
                <option value="API_CLOUD">API_CLOUD (Mercado Pago / REST)</option>
                <option value="LOCAL_BRIDGE">LOCAL_BRIDGE (PinPad TCP/USB)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Código</label>
              <input
                type="text"
                required
                value={form.codigo}
                onChange={(e) => setForm((p) => ({ ...p, codigo: e.target.value }))}
                placeholder="TERM-01"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Nombre</label>
              <input
                type="text"
                required
                value={form.nombre}
                onChange={(e) => setForm((p) => ({ ...p, nombre: e.target.value }))}
                placeholder="Terminal Mostrador 1"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>

          {form.modo_integracion !== 'MANUAL' && (
            <div className="space-y-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Device ID / Serial</label>
                <input
                  type="text"
                  value={form.device_id}
                  onChange={(e) => setForm((p) => ({ ...p, device_id: e.target.value }))}
                  placeholder="PAX_A910__..."
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
              <div>
                <label className="block font-bold uppercase text-slate-500 mb-1">Access Token (opcional para Sandbox)</label>
                <input
                  type="password"
                  value={form.access_token}
                  onChange={(e) => setForm((p) => ({ ...p, access_token: e.target.value }))}
                  placeholder="APP_USR-..."
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.sandbox}
                  onChange={(e) => setForm((p) => ({ ...p, sandbox: e.target.checked }))}
                />
                <span>Modo Sandbox / Simulación</span>
              </label>
            </div>
          )}

          <div className="flex flex-wrap gap-4 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.permite_msi} onChange={(e) => setForm((p) => ({ ...p, permite_msi: e.target.checked }))} />
              <span>Permite MSI</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.permite_cashback} onChange={(e) => setForm((p) => ({ ...p, permite_cashback: e.target.checked }))} />
              <span>Permite Cashback</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.es_default} onChange={(e) => setForm((p) => ({ ...p, es_default: e.target.checked }))} />
              <span>Terminal por Defecto</span>
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button type="submit">Guardar Terminal</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TerminalesPage;
