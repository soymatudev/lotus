import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../../shared/services/ApiClient';
import { Alerts } from '../../../shared/services/Alerts';
import Button from '../../../shared/components/Button';
import Modal from '../../../shared/components/Modal';
import { Users, Plus, Search, Edit2, Wallet } from 'lucide-react';

const ClientesPage = () => {
  const [clientes, setClientes] = useState([]);
  const [listasPrecios, setListasPrecios] = useState([]);
  const [term, setTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    codigo: '',
    rfc: '',
    razon_social: '',
    nombre_comercial: '',
    regimen_fiscal: '616',
    codigo_postal: '06000',
    email: '',
    telefono: '',
    tipo_cliente: 'PUBLICO',
    cve_lista_precio: '',
    limite_credito: '0',
    dias_credito: '0',
    uso_cfdi_predet: 'G03',
  });

  const [abonoCliente, setAbonoCliente] = useState(null);
  const [abonoMonto, setAbonoMonto] = useState('');
  const [abonoRef, setAbonoRef] = useState('');

  const cargarTodo = useCallback(async () => {
    setLoading(true);
    try {
      const [cliRes, lstRes] = await Promise.all([
        api.get(`/clientes/paginated?page=1&pageSize=30&term=${encodeURIComponent(term)}`),
        api.get('/precios/listas'),
      ]);
      setClientes(cliRes?.clientes || []);
      setListasPrecios(Array.isArray(lstRes) ? lstRes : []);
    } catch (err) {
      Alerts.showError('Error', err.message);
    } finally {
      setLoading(false);
    }
  }, [term]);

  useEffect(() => {
    cargarTodo();
  }, [cargarTodo]);

  const abrirModal = (cli = null) => {
    if (cli) {
      setEditing(cli);
      setForm({
        codigo: cli.codigo || '',
        rfc: cli.rfc || '',
        razon_social: cli.razon_social || '',
        nombre_comercial: cli.nombre_comercial || '',
        regimen_fiscal: cli.regimen_fiscal || '616',
        codigo_postal: cli.codigo_postal || '06000',
        email: cli.email || '',
        telefono: cli.telefono || '',
        tipo_cliente: cli.tipo_cliente || 'PUBLICO',
        cve_lista_precio: cli.cve_lista_precio || '',
        limite_credito: String(cli.limite_credito || 0),
        dias_credito: String(cli.dias_credito || 0),
        uso_cfdi_predet: cli.uso_cfdi_predet || 'G03',
      });
    } else {
      setEditing(null);
      setForm({
        codigo: '',
        rfc: '',
        razon_social: '',
        nombre_comercial: '',
        regimen_fiscal: '616',
        codigo_postal: '06000',
        email: '',
        telefono: '',
        tipo_cliente: 'PUBLICO',
        cve_lista_precio: '',
        limite_credito: '0',
        dias_credito: '0',
        uso_cfdi_predet: 'G03',
      });
    }
    setModalOpen(true);
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      cve_lista_precio: form.cve_lista_precio ? Number(form.cve_lista_precio) : null,
      limite_credito: Number(form.limite_credito) || 0,
      dias_credito: Number(form.dias_credito) || 0,
      email: form.email || null,
    };

    try {
      if (editing) {
        await api.put(`/clientes/${editing.clave}`, payload);
        Alerts.showSuccess('Actualizado', 'Cliente actualizado correctamente.');
      } else {
        await api.post('/clientes', payload);
        Alerts.showSuccess('Creado', 'Cliente registrado correctamente.');
      }
      setModalOpen(false);
      cargarTodo();
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  const handleAbono = async (e) => {
    e.preventDefault();
    if (!abonoCliente) return;
    try {
      await api.post(`/clientes/${abonoCliente.clave}/abono`, {
        monto: Number(abonoMonto),
        referencia: abonoRef || 'Abono en caja',
      });
      setAbonoCliente(null);
      setAbonoMonto('');
      setAbonoRef('');
      Alerts.showSuccess('Abono Aplicado', 'Saldo de cliente actualizado.');
      cargarTodo();
    } catch (err) {
      Alerts.showError('Error', err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-600 flex items-center justify-center">
            <Users size={18} />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 dark:text-slate-100">Clientes, Crédito y Datos Fiscales</h1>
            <p className="text-xs text-slate-500">Catálogo de clientes, listas asignadas, crédito, abonos y CFDI 4.0</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar RFC o razón social..."
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs"
            />
          </div>
          <Button onClick={() => abrirModal()}>
            <Plus size={14} /> Nuevo Cliente
          </Button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3">RFC</th>
                <th>Razón Social</th>
                <th>Tipo / Lista</th>
                <th>Límite Crédito</th>
                <th>Saldo Actual</th>
                <th className="px-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {loading ? (
                <tr><td colSpan={6} className="py-8 text-center text-slate-400">Cargando clientes...</td></tr>
              ) : clientes.map((c) => (
                <tr key={c.clave} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                  <td className="px-4 py-2.5 font-mono font-bold">{c.rfc}</td>
                  <td>
                    <div className="font-bold text-slate-900 dark:text-slate-100">{c.razon_social}</div>
                    <div className="text-[11px] text-slate-400">CP {c.codigo_postal} · Régimen {c.regimen_fiscal}</div>
                  </td>
                  <td>
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-semibold">{c.tipo_cliente}</span>
                    {c.lista_precio && <span className="ml-1 text-[11px] text-slate-500">{c.lista_precio.nombre}</span>}
                  </td>
                  <td>${Number(c.limite_credito).toFixed(2)}</td>
                  <td className={Number(c.saldo_actual) > 0 ? 'font-bold text-rose-600' : 'text-slate-500'}>
                    ${Number(c.saldo_actual).toFixed(2)}
                  </td>
                  <td className="px-4 text-right space-x-1">
                    {Number(c.saldo_actual) > 0 && (
                      <button
                        onClick={() => { setAbonoCliente(c); setAbonoMonto(String(c.saldo_actual)); }}
                        className="p-1.5 rounded-lg hover:bg-emerald-50 text-emerald-600"
                        title="Registrar Abono"
                      >
                        <Wallet size={14} />
                      </button>
                    )}
                    <button onClick={() => abrirModal(c)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600">
                      <Edit2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Editar Cliente' : 'Nuevo Cliente'} maxWidth="max-w-2xl">
        <form onSubmit={handleGuardar} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">RFC</label>
              <input type="text" required value={form.rfc} onChange={(e) => setForm((p) => ({ ...p, rfc: e.target.value.toUpperCase() }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono" />
            </div>
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Razón Social</label>
              <input type="text" required value={form.razon_social} onChange={(e) => setForm((p) => ({ ...p, razon_social: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Régimen Fiscal</label>
              <input type="text" required value={form.regimen_fiscal} onChange={(e) => setForm((p) => ({ ...p, regimen_fiscal: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            </div>
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Código Postal</label>
              <input type="text" required value={form.codigo_postal} onChange={(e) => setForm((p) => ({ ...p, codigo_postal: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            </div>
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Uso CFDI</label>
              <input type="text" value={form.uso_cfdi_predet} onChange={(e) => setForm((p) => ({ ...p, uso_cfdi_predet: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Tipo Cliente</label>
              <select value={form.tipo_cliente} onChange={(e) => setForm((p) => ({ ...p, tipo_cliente: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                <option value="PUBLICO">PUBLICO</option>
                <option value="MAYORISTA">MAYORISTA</option>
                <option value="SOCIO">SOCIO</option>
                <option value="EMPRESA">EMPRESA</option>
              </select>
            </div>
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Lista de Precio</label>
              <select value={form.cve_lista_precio} onChange={(e) => setForm((p) => ({ ...p, cve_lista_precio: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800">
                <option value="">Automática</option>
                {listasPrecios.map((l) => <option key={l.clave} value={l.clave}>{l.nombre}</option>)}
              </select>
            </div>
            <div>
              <label className="block font-bold uppercase text-slate-500 mb-1">Límite Crédito ($)</label>
              <input type="number" step="0.01" value={form.limite_credito} onChange={(e) => setForm((p) => ({ ...p, limite_credito: e.target.value }))} className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setModalOpen(false)}>Cancelar</Button>
            <Button type="submit">Guardar Cliente</Button>
          </div>
        </form>
      </Modal>

      <Modal isOpen={Boolean(abonoCliente)} onClose={() => setAbonoCliente(null)} title={`Registrar Abono - ${abonoCliente?.razon_social || ''}`}>
        <form onSubmit={handleAbono} className="space-y-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 flex justify-between">
            <span>Saldo actual:</span>
            <strong className="text-rose-600">${Number(abonoCliente?.saldo_actual || 0).toFixed(2)}</strong>
          </div>
          <input type="number" step="0.01" required max={abonoCliente?.saldo_actual} value={abonoMonto} onChange={(e) => setAbonoMonto(e.target.value)} placeholder="Monto del abono" className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-bold" />
          <input type="text" value={abonoRef} onChange={(e) => setAbonoRef(e.target.value)} placeholder="Referencia de pago" className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800" />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setAbonoCliente(null)}>Cancelar</Button>
            <Button type="submit">Aplicar Abono</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ClientesPage;
