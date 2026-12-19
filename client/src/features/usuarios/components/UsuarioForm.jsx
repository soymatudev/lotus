import React, { useState, useEffect, useMemo } from 'react';
import { ModulosService } from '../../modulos/services/modulosService';
import { api } from '../../../shared/services/ApiClient';
import Input from '../../../shared/components/Input';
import Button from '../../../shared/components/Button';
import { ShieldCheck, Store, Building2 } from 'lucide-react';

const PRESET_ROUTES = {
  SOLO_POS: {
    '/ventas/pos': { puede_leer: true, puede_escribir: true, puede_eliminar: false },
    '/ventas/caja': { puede_leer: true, puede_escribir: true, puede_eliminar: false },
    '/ventas/clientes': { puede_leer: true, puede_escribir: true, puede_eliminar: false },
    '/inventarios/productos': { puede_leer: true, puede_escribir: false, puede_eliminar: false },
  },
  SUPERVISOR_TIENDA: {
    '/ventas/pos': { puede_leer: true, puede_escribir: true, puede_eliminar: true },
    '/ventas/caja': { puede_leer: true, puede_escribir: true, puede_eliminar: false },
    '/ventas/reportes': { puede_leer: true, puede_escribir: false, puede_eliminar: false },
    '/ventas/clientes': { puede_leer: true, puede_escribir: true, puede_eliminar: false },
    '/ventas/facturacion': { puede_leer: true, puede_escribir: true, puede_eliminar: false },
    '/inventarios/productos': { puede_leer: true, puede_escribir: true, puede_eliminar: false },
    '/inventarios/marcas': { puede_leer: true, puede_escribir: true, puede_eliminar: false },
    '/inventarios/almacenes': { puede_leer: true, puede_escribir: false, puede_eliminar: false },
    '/inventarios/movimientos': { puede_leer: true, puede_escribir: true, puede_eliminar: false },
    '/inventarios/precios': { puede_leer: true, puede_escribir: true, puede_eliminar: false },
  },
};

const UsuarioForm = ({ onSave, onCancel, usuarioToEdit }) => {
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const [allModules, setAllModules] = useState([]);
  const [allEmpresas, setAllEmpresas] = useState([]);
  const [selectedEmpresas, setSelectedEmpresas] = useState(new Set());
  const [activeEmpresaTab, setActiveEmpresaTab] = useState(null);
  // Mapa keyed por `${cve_empresa}:${cve_modulo}` -> { puede_leer, puede_escribir, puede_eliminar }
  const [permisosMap, setPermisosMap] = useState({});

  const [loading, setLoading] = useState(false);
  const [loadingCatalogs, setLoadingCatalogs] = useState(true);

  useEffect(() => {
    const fetchCatalogs = async () => {
      try {
        setLoadingCatalogs(true);
        const [modules, empresas] = await Promise.all([
          ModulosService.getAll(),
          api.get('/empresas'),
        ]);
        setAllModules(Array.isArray(modules) ? modules : []);
        const empList = Array.isArray(empresas) ? empresas : [];
        setAllEmpresas(empList);
        if (!usuarioToEdit && empList.length > 0) {
          setSelectedEmpresas(new Set([empList[0].clave]));
          setActiveEmpresaTab(empList[0].clave);
        }
      } catch (error) {
        console.error('Error cargando módulos/empresas:', error);
      } finally {
        setLoadingCatalogs(false);
      }
    };
    fetchCatalogs();
  }, [usuarioToEdit]);

  useEffect(() => {
    if (usuarioToEdit) {
      setNombreCompleto(usuarioToEdit.nombre_completo || usuarioToEdit.descri || '');
      setUsername(usuarioToEdit.username || '');
      setPassword('');

      const empIds = (usuarioToEdit.empresas_acceso || []).map((ea) => ea.cve_empresa);
      const empSet = new Set(empIds);
      setSelectedEmpresas(empSet);
      if (empIds.length > 0) {
        setActiveEmpresaTab(empIds[0]);
      }

      const initialMap = {};
      (usuarioToEdit.permisos || usuarioToEdit.usuario_permiso || []).forEach((p) => {
        if (!p.cve_modulo) return;
        const empKey = p.cve_empresa ?? empIds[0] ?? 1;
        initialMap[`${empKey}:${p.cve_modulo}`] = {
          puede_leer: Boolean(p.puede_leer),
          puede_escribir: Boolean(p.puede_escribir),
          puede_eliminar: Boolean(p.puede_eliminar),
        };
      });
      setPermisosMap(initialMap);
    } else {
      setNombreCompleto('');
      setUsername('');
      setPassword('');
      setPermisosMap({});
    }
  }, [usuarioToEdit]);

  const toggleEmpresa = (cveEmpresa) => {
    const next = new Set(selectedEmpresas);
    if (next.has(cveEmpresa)) {
      next.delete(cveEmpresa);
      if (activeEmpresaTab === cveEmpresa) {
        const remaining = Array.from(next);
        setActiveEmpresaTab(remaining[0] || null);
      }
    } else {
      next.add(cveEmpresa);
      if (!activeEmpresaTab) setActiveEmpresaTab(cveEmpresa);
    }
    setSelectedEmpresas(next);
  };

  const togglePermiso = (cveModulo, campo) => {
    if (!activeEmpresaTab) return;
    const key = `${activeEmpresaTab}:${cveModulo}`;
    setPermisosMap((prev) => {
      const curr = prev[key] || { puede_leer: false, puede_escribir: false, puede_eliminar: false };
      const nextVal = !curr[campo];
      const updated = { ...curr, [campo]: nextVal };
      if ((campo === 'puede_escribir' || campo === 'puede_eliminar') && nextVal) {
        updated.puede_leer = true;
      }
      if (campo === 'puede_leer' && !nextVal) {
        updated.puede_escribir = false;
        updated.puede_eliminar = false;
      }
      return { ...prev, [key]: updated };
    });
  };

  const applyPreset = (presetKey) => {
    if (!activeEmpresaTab) return;
    setPermisosMap((prev) => {
      const next = { ...prev };
      allModules.forEach((mod) => {
        const key = `${activeEmpresaTab}:${mod.clave}`;
        if (presetKey === 'ERP_COMPLETO') {
          next[key] = { puede_leer: true, puede_escribir: true, puede_eliminar: true };
        } else if (presetKey === 'LIMPIAR') {
          next[key] = { puede_leer: false, puede_escribir: false, puede_eliminar: false };
        } else {
          const rule = PRESET_ROUTES[presetKey]?.[mod.ruta];
          next[key] = rule
            ? { ...rule }
            : { puede_leer: false, puede_escribir: false, puede_eliminar: false };
        }
      });
      return next;
    });
  };

  const selectedEmpresasList = useMemo(
    () => allEmpresas.filter((e) => selectedEmpresas.has(e.clave)),
    [allEmpresas, selectedEmpresas]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const userData = {
      nombre_completo: nombreCompleto,
      descri: nombreCompleto,
      username,
    };
    if (password) {
      userData.hash_password = password;
    }

    const empresasIds = Array.from(selectedEmpresas);
    const usuarioPermisoData = [];

    Object.entries(permisosMap).forEach(([compositeKey, flags]) => {
      const [empStr, modStr] = compositeKey.split(':');
      const cveEmpresa = parseInt(empStr, 10);
      const cveModulo = parseInt(modStr, 10);
      if (selectedEmpresas.has(cveEmpresa) && (flags.puede_leer || flags.puede_escribir || flags.puede_eliminar)) {
        usuarioPermisoData.push({
          cve_empresa: cveEmpresa,
          cve_modulo: cveModulo,
          puede_leer: Boolean(flags.puede_leer || flags.puede_escribir || flags.puede_eliminar),
          puede_escribir: Boolean(flags.puede_escribir),
          puede_eliminar: Boolean(flags.puede_eliminar),
        });
      }
    });

    try {
      await onSave({ userData, usuarioPermisoData, empresasIds });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          id="usuario-descri"
          label="Nombre Completo"
          value={nombreCompleto}
          onChange={(e) => setNombreCompleto(e.target.value)}
          required
          placeholder="Ej: María López (Caja 1)"
        />
        <Input
          id="usuario-username"
          label="Nombre de Usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          placeholder="Ej: cajero1"
          disabled={!!usuarioToEdit}
        />
      </div>

      <Input
        id="usuario-password"
        label={usuarioToEdit ? 'Nueva Contraseña (opcional)' : 'Contraseña'}
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required={!usuarioToEdit}
        placeholder={usuarioToEdit ? 'Dejar vacío para no cambiar' : 'Contraseña segura'}
      />

      {/* Empresas asignadas */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          1. Empresas Autorizadas
        </h3>
        <div className="flex flex-wrap gap-2">
          {allEmpresas.map((emp) => {
            const active = selectedEmpresas.has(emp.clave);
            return (
              <button
                key={emp.clave}
                type="button"
                onClick={() => toggleEmpresa(emp.clave)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-rose-600 text-white border-rose-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                }`}
              >
                {emp.es_cedis ? <Building2 size={13} /> : <Store size={13} />}
                <span>{emp.nombre_corto}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Matriz de permisos por empresa y módulo */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-rose-600" />
            2. Permisos por Empresa y Módulo
          </h3>
          {activeEmpresaTab && (
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => applyPreset('SOLO_POS')}
                className="px-2 py-1 text-[11px] font-medium rounded bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800"
              >
                Solo POS
              </button>
              <button
                type="button"
                onClick={() => applyPreset('SUPERVISOR_TIENDA')}
                className="px-2 py-1 text-[11px] font-medium rounded bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800"
              >
                Supervisor POS + Inv.
              </button>
              <button
                type="button"
                onClick={() => applyPreset('ERP_COMPLETO')}
                className="px-2 py-1 text-[11px] font-medium rounded bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800"
              >
                ERP Completo
              </button>
              <button
                type="button"
                onClick={() => applyPreset('LIMPIAR')}
                className="px-2 py-1 text-[11px] font-medium rounded bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700"
              >
                Limpiar
              </button>
            </div>
          )}
        </div>

        {selectedEmpresasList.length > 0 && (
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {selectedEmpresasList.map((emp) => (
              <button
                key={emp.clave}
                type="button"
                onClick={() => setActiveEmpresaTab(emp.clave)}
                className={`px-3 py-1 rounded-md text-xs font-semibold shrink-0 transition-colors ${
                  activeEmpresaTab === emp.clave
                    ? 'bg-slate-800 text-white dark:bg-rose-600'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {emp.nombre_corto}
              </button>
            ))}
          </div>
        )}

        {loadingCatalogs ? (
          <p className="text-xs text-slate-500">Cargando módulos y empresas...</p>
        ) : !activeEmpresaTab ? (
          <p className="text-xs text-amber-600">Selecciona al menos una empresa para configurar sus módulos.</p>
        ) : (
          <div className="max-h-64 overflow-y-auto border border-slate-200 dark:border-slate-700 rounded-lg divide-y divide-slate-100 dark:divide-slate-800">
            <div className="grid grid-cols-12 px-3 py-2 bg-slate-50 dark:bg-slate-800/80 text-[11px] font-semibold text-slate-500 dark:text-slate-400 sticky top-0">
              <div className="col-span-6">Módulo</div>
              <div className="col-span-2 text-center">Leer</div>
              <div className="col-span-2 text-center">Escribir</div>
              <div className="col-span-2 text-center">Eliminar</div>
            </div>
            {allModules.map((mod) => {
              const p = permisosMap[`${activeEmpresaTab}:${mod.clave}`] || {
                puede_leer: false,
                puede_escribir: false,
                puede_eliminar: false,
              };
              return (
                <div key={mod.clave} className="grid grid-cols-12 items-center px-3 py-2 text-xs hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <div className="col-span-6 pr-2">
                    <div className="font-medium text-slate-800 dark:text-slate-200 truncate">{mod.descri}</div>
                    <div className="text-[10px] text-slate-400 font-mono truncate">{mod.ruta}</div>
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <input
                      type="checkbox"
                      checked={p.puede_leer}
                      onChange={() => togglePermiso(mod.clave, 'puede_leer')}
                      className="h-4 w-4 accent-rose-600 rounded cursor-pointer"
                    />
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <input
                      type="checkbox"
                      checked={p.puede_escribir}
                      onChange={() => togglePermiso(mod.clave, 'puede_escribir')}
                      className="h-4 w-4 accent-rose-600 rounded cursor-pointer"
                    />
                  </div>
                  <div className="col-span-2 flex justify-center">
                    <input
                      type="checkbox"
                      checked={p.puede_eliminar}
                      onChange={() => togglePermiso(mod.clave, 'puede_eliminar')}
                      className="h-4 w-4 accent-rose-600 rounded cursor-pointer"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex justify-end space-x-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          disabled={loading}
        >
          Cancelar
        </button>
        <Button type="submit" disabled={loading || loadingCatalogs}>
          {loading ? 'Guardando...' : usuarioToEdit ? 'Actualizar Usuario' : 'Crear Usuario'}
        </Button>
      </div>
    </form>
  );
};

export default UsuarioForm;
