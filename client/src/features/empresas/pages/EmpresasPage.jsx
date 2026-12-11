import React, { useState, useEffect } from 'react';
import { Building2, Plus, Search, Edit2, Trash2, Check, RefreshCw, Server, Globe, Shield, Store } from 'lucide-react';
import Button from '../../../shared/components/Button';
import Input from '../../../shared/components/Input';
import Modal from '../../../shared/components/Modal';

import { api } from '../../../shared/services/ApiClient';

const EmpresasPage = () => {
  const [empresas, setEmpresas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmpresa, setEditingEmpresa] = useState(null);

  const initialFormState = {
    nombre_corto: '',
    razon_social: '',
    rfc: '',
    url_servidor: '',
    es_cedis: false,
    es_tienda: true,
    db_local: 'lotus',
    db_matriz: 'lotmex',
    db_corp: '',
    ws_local_dns: '',
    ws_local_ip: '',
    ws_matriz_dns: '',
    ws_matriz_ip: '',
    usuarios_ids: [],
  };

  const [formData, setFormData] = useState(initialFormState);

  const fetchEmpresas = async () => {
    setLoading(true);
    try {
      const data = await api.get(`/empresas/paginated?nombre=${encodeURIComponent(searchTerm)}`);
      setEmpresas(data.empresas || []);
    } catch (err) {
      console.error('Error fetching empresas:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchUsuarios = async () => {
    try {
      const data = await api.get('/auth/users');
      setUsuarios(data || []);
    } catch (err) {
      console.error('Error fetching usuarios:', err);
    }
  };

  useEffect(() => {
    fetchEmpresas();
    fetchUsuarios();
  }, [searchTerm]);

  const handleOpenModal = (empresa = null) => {
    if (empresa) {
      setEditingEmpresa(empresa);
      const userIds = empresa.usuarios_acceso ? empresa.usuarios_acceso.map(ua => ua.cve_usuario) : [];
      setFormData({
        nombre_corto: empresa.nombre_corto || '',
        razon_social: empresa.razon_social || '',
        rfc: empresa.rfc || '',
        url_servidor: empresa.url_servidor || '',
        es_cedis: !!empresa.es_cedis,
        es_tienda: !!empresa.es_tienda,
        db_local: empresa.db_local || '',
        db_matriz: empresa.db_matriz || '',
        db_corp: empresa.db_corp || '',
        ws_local_dns: empresa.ws_local_dns || '',
        ws_local_ip: empresa.ws_local_ip || '',
        ws_matriz_dns: empresa.ws_matriz_dns || '',
        ws_matriz_ip: empresa.ws_matriz_ip || '',
        usuarios_ids: userIds,
      });
    } else {
      setEditingEmpresa(null);
      setFormData(initialFormState);
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEmpresa) {
        await api.put(`/empresas/${editingEmpresa.clave}`, formData);
      } else {
        await api.post('/empresas', formData);
      }

      setIsModalOpen(false);
      fetchEmpresas();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (clave) => {
    if (!confirm('¿Estás seguro de desactivar esta empresa?')) return;
    try {
      await api.delete(`/empresas/${clave}`);
      fetchEmpresas();
    } catch (err) {
      alert('Error al desactivar la empresa');
    }
  };

  const toggleUserAccess = (userId) => {
    setFormData(prev => {
      const exists = prev.usuarios_ids.includes(userId);
      const updated = exists
        ? prev.usuarios_ids.filter(id => id !== userId)
        : [...prev.usuarios_ids, userId];
      return { ...prev, usuarios_ids: updated };
    });
  };

  return (
    <div className="p-4 space-y-4 max-w-7xl mx-auto select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Building2 className="text-rose-600 dark:text-rose-400" size={24} />
            Empresas y Bases de Datos
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Administra los entornos de base de datos, parámetros de WebService y asignación de usuarios
          </p>
        </div>

        <Button onClick={() => handleOpenModal()}>
          <Plus size={16} /> Nueva Empresa
        </Button>
      </div>

      {/* Buscador */}
      <div className="bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex items-center gap-3">
        <Search size={18} className="text-slate-400 shrink-0 ml-1" />
        <input
          type="text"
          placeholder="Buscar por Nombre Corto o Razón Social..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-transparent text-xs text-slate-800 dark:text-slate-100 focus:outline-none placeholder-slate-400"
        />
        <button onClick={fetchEmpresas} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-500">
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* Tabla de Empresas */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700 dark:text-slate-300">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-[11px] font-bold uppercase tracking-wider text-slate-500 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="py-3 px-4">Clave</th>
                <th className="py-3 px-4">Nombre Corto</th>
                <th className="py-3 px-4">Razón Social / RFC</th>
                <th className="py-3 px-4">Tipo Nodo</th>
                <th className="py-3 px-4">Bases de Datos</th>
                <th className="py-3 px-4">Usuarios Con Acceso</th>
                <th className="py-3 px-4 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {empresas.map((emp) => (
                <tr key={emp.clave} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900 dark:text-slate-100">#{emp.clave}</td>
                  <td className="py-3 px-4 font-bold text-rose-600 dark:text-rose-400">{emp.nombre_corto}</td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-slate-800 dark:text-slate-200">{emp.razon_social}</div>
                    <div className="text-[10px] text-slate-400 font-mono">{emp.rfc || 'Sin RFC'}</div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-1">
                      {emp.es_cedis && <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 text-[10px] font-bold">CEDIS</span>}
                      {emp.es_tienda && <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px] font-bold">TIENDA</span>}
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono text-[11px]">
                    <div>Local: <strong className="text-slate-800 dark:text-slate-200">{emp.db_local || '-'}</strong></div>
                    <div>Matriz: <strong className="text-slate-800 dark:text-slate-200">{emp.db_matriz || '-'}</strong></div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex -space-x-1 overflow-hidden">
                      {emp.usuarios_acceso && emp.usuarios_acceso.map((ua) => (
                        <div
                          key={ua.cve_usuario}
                          title={ua.usuario?.nombre_completo || ua.usuario?.username}
                          className="w-6 h-6 rounded-full bg-slate-800 text-white font-bold text-[10px] flex items-center justify-center border-2 border-white dark:border-slate-900 shrink-0"
                        >
                          {ua.usuario?.username?.charAt(0).toUpperCase()}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => handleOpenModal(emp)}
                        className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-lg transition-colors"
                        title="Editar"
                      >
                        <Edit2 size={15} />
                      </button>
                      <button
                        onClick={() => handleDelete(emp.clave)}
                        className="p-1.5 hover:bg-rose-50 dark:hover:bg-slate-800 text-rose-600 rounded-lg transition-colors"
                        title="Desactivar"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Formulario Detallado de Empresa */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingEmpresa ? `Editar Empresa #${editingEmpresa.clave}` : 'Nueva Empresa / Base de Datos'}
      >
        <form onSubmit={handleSubmit} className="space-y-4 max-h-[75vh] overflow-y-auto pr-1">
          
          {/* Datos Generales */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 border-b border-rose-100 dark:border-slate-800 pb-1">
              1. Datos de Identificación
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                id="nombre_corto"
                label="Nombre Corto"
                value={formData.nombre_corto}
                onChange={(e) => setFormData({ ...formData, nombre_corto: e.target.value })}
                placeholder="ej: Productos(PCZ)"
                required
              />
              <Input
                id="rfc"
                label="RFC"
                value={formData.rfc}
                onChange={(e) => setFormData({ ...formData, rfc: e.target.value })}
                placeholder="ej: PCZ900101XYZ"
              />
            </div>

            <Input
              id="razon_social"
              label="Razón Social"
              value={formData.razon_social}
              onChange={(e) => setFormData({ ...formData, razon_social: e.target.value })}
              placeholder="ej: Productos de Consumo Z, S.A. de C.V."
              required
            />

            <Input
              id="url_servidor"
              label="URL Servidor Principal"
              value={formData.url_servidor}
              onChange={(e) => setFormData({ ...formData, url_servidor: e.target.value })}
              placeholder="ej: http://w2.pcz.com.mx"
            />
          </div>

          {/* Tipo de Nodo */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 border-b border-rose-100 dark:border-slate-800 pb-1">
              2. Tipo de Nodo
            </h3>
            <div className="flex gap-6 text-xs font-medium">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.es_cedis}
                  onChange={(e) => setFormData({ ...formData, es_cedis: e.target.checked })}
                  className="rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                />
                CEDIS (Centro de Distribución)
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.es_tienda}
                  onChange={(e) => setFormData({ ...formData, es_tienda: e.target.checked })}
                  className="rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                />
                Tienda / Sucursal POS
              </label>
            </div>
          </div>

          {/* Nombres de Bases de Datos */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 border-b border-rose-100 dark:border-slate-800 pb-1">
              3. Conexiones de Base de Datos
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Input
                id="db_local"
                label="DB Local"
                value={formData.db_local}
                onChange={(e) => setFormData({ ...formData, db_local: e.target.value })}
                placeholder="ej: lotus"
              />
              <Input
                id="db_matriz"
                label="DB Matriz"
                value={formData.db_matriz}
                onChange={(e) => setFormData({ ...formData, db_matriz: e.target.value })}
                placeholder="ej: lotmex"
              />
              <Input
                id="db_corp"
                label="DB Corp"
                value={formData.db_corp}
                onChange={(e) => setFormData({ ...formData, db_corp: e.target.value })}
                placeholder="ej: pcz@zeta"
              />
            </div>
          </div>

          {/* WebServices (WS) */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 border-b border-rose-100 dark:border-slate-800 pb-1">
              4. WebServices (WS / APIs)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Input
                id="ws_local_dns"
                label="WS Local DNS"
                value={formData.ws_local_dns}
                onChange={(e) => setFormData({ ...formData, ws_local_dns: e.target.value })}
                placeholder="http://next.pcz.com.mx/gateway.php"
              />
              <Input
                id="ws_local_ip"
                label="WS Local IP"
                value={formData.ws_local_ip}
                onChange={(e) => setFormData({ ...formData, ws_local_ip: e.target.value })}
                placeholder="http://10.1.1.16/gateway.php"
              />
              <Input
                id="ws_matriz_dns"
                label="WS Matriz DNS"
                value={formData.ws_matriz_dns}
                onChange={(e) => setFormData({ ...formData, ws_matriz_dns: e.target.value })}
                placeholder="http://next.pcz.com.mx/gateway.php"
              />
              <Input
                id="ws_matriz_ip"
                label="WS Matriz IP"
                value={formData.ws_matriz_ip}
                onChange={(e) => setFormData({ ...formData, ws_matriz_ip: e.target.value })}
                placeholder="http://10.1.1.16/gateway.php"
              />
            </div>
          </div>

          {/* Asignación de Usuarios Autorizados */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 border-b border-rose-100 dark:border-slate-800 pb-1">
              5. Usuarios con Acceso Asignado
            </h3>
            <div className="grid grid-cols-2 gap-2 max-h-36 overflow-y-auto p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
              {usuarios.map(u => {
                const isAssigned = formData.usuarios_ids.includes(u.clave);
                return (
                  <label
                    key={u.clave}
                    onClick={() => toggleUserAccess(u.clave)}
                    className={`flex items-center gap-2 p-2 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                      isAssigned ? 'bg-rose-50 dark:bg-slate-700 text-rose-700 dark:text-rose-300 font-bold' : 'hover:bg-slate-100 dark:hover:bg-slate-700/50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isAssigned}
                      onChange={() => {}}
                      className="rounded border-slate-300 text-rose-600 focus:ring-rose-500"
                    />
                    <span className="truncate">{u.nombre_completo || u.username}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="pt-3 flex justify-end gap-2">
            <Button type="button" variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">
              Guardar Empresa
            </Button>
          </div>

        </form>
      </Modal>
    </div>
  );
};

export default EmpresasPage;
