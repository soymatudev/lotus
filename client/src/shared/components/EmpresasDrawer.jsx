import React, { useState, useEffect } from 'react';
import { X, Database, Check, Building2, Store, Server, Globe, RefreshCw } from 'lucide-react';
import { api } from '../services/ApiClient';
import { useUI } from '../context/UIContext';

const EmpresasDrawer = () => {
  const { isEmpresasDrawerOpen, setEmpresasDrawerOpen, activeEmpresa, setActiveEmpresa } = useUI();
  const [empresas, setEmpresas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchMisEmpresas = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.get('/empresas/mis-empresas');
      setEmpresas(data || []);

      // Si no hay empresa activa seleccionada, seleccionar la primera por defecto
      if (data && data.length > 0 && !activeEmpresa) {
        setActiveEmpresa(data[0]);
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isEmpresasDrawerOpen) {
      fetchMisEmpresas();
    }
  }, [isEmpresasDrawerOpen]);

  if (!isEmpresasDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden select-none">
      {/* Overlay translúcido */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs transition-opacity"
        onClick={() => setEmpresasDrawerOpen(false)}
      ></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col">
          
          {/* Header del Drawer */}
          <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center font-bold">
                <Database size={18} />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                  Empresas / Bases de Datos
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Selecciona el entorno de trabajo activo
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-1">
              <button
                onClick={fetchMisEmpresas}
                className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors"
                title="Actualizar"
              >
                <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
              </button>
              <button
                onClick={() => setEmpresasDrawerOpen(false)}
                className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg text-slate-500 transition-colors"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Lista de Empresas */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {loading && (
              <div className="flex justify-center py-10 text-xs text-slate-500">
                Cargando empresas asignadas...
              </div>
            )}

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-600 text-xs text-center">
                {error}
              </div>
            )}

            {!loading && empresas.length === 0 && (
              <div className="text-center py-10 text-slate-500 text-xs">
                No tienes empresas asignadas.
              </div>
            )}

            {empresas.map(emp => {
              const isSelected = activeEmpresa?.clave === emp.clave;
              return (
                <div
                  key={emp.clave}
                  onClick={() => {
                    setActiveEmpresa(emp);
                    setEmpresasDrawerOpen(false);
                  }}
                  className={`
                    p-4 rounded-xl border transition-all cursor-pointer relative group
                    ${isSelected
                      ? 'bg-rose-50/60 dark:bg-slate-800 border-rose-600 dark:border-rose-500 shadow-sm'
                      : 'bg-white dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}
                  `}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className={`p-2 rounded-lg ${isSelected ? 'bg-rose-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
                        {emp.es_cedis ? <Building2 size={18} /> : <Store size={18} />}
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100">
                          {emp.nombre_corto || emp.razon_social}
                        </h3>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                          {emp.razon_social}
                        </p>
                      </div>
                    </div>

                    {isSelected && (
                      <span className="flex items-center gap-1 text-[10px] font-bold bg-rose-600 text-white px-2 py-0.5 rounded-full shadow-2xs">
                        <Check size={12} /> ACTIVA
                      </span>
                    )}
                  </div>

                  {/* Detalles Técnicos de la BD */}
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700/60 grid grid-cols-2 gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                    <div className="flex items-center gap-1.5">
                      <Server size={12} className="text-rose-500" />
                      <span>BD Local: <strong className="text-slate-700 dark:text-slate-300">{emp.db_local || 'N/A'}</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Globe size={12} className="text-amber-500" />
                      <span>BD Matriz: <strong className="text-slate-700 dark:text-slate-300">{emp.db_matriz || 'N/A'}</strong></span>
                    </div>
                  </div>

                  {emp.url_servidor && (
                    <div className="mt-2 text-[10px] text-slate-400 font-mono truncate">
                      Host: {emp.url_servidor}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Footer Informativo */}
          <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-[11px] text-slate-500 text-center font-medium">
            Al seleccionar una empresa se actualiza la conexión de base de datos activa.
          </div>

        </div>
      </div>
    </div>
  );
};

export default EmpresasDrawer;
