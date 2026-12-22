import React, { useState, useEffect, useMemo } from 'react';
import {
  ShoppingCart,
  Receipt,
  Package,
  AlertTriangle,
  CreditCard,
  Users,
  BarChart3,
  Thermometer,
  Sparkles,
  ArrowRight,
  Clock,
  Store,
  Database,
  RefreshCw,
  Boxes,
  Tags,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { api } from '../../../shared/services/ApiClient';
import { useAuth } from '../../../shared/hooks/useAuth';
import { useUI } from '../../../shared/context/UIContext';
import { useTabs } from '../../../shared/context/TabsContext';
import { resolveModuleComponent } from '../../../shared/components/MenuItem';

const TIPS_DEL_DIA = [
  'Escanea códigos de caja o báscula directamente en el POS para aplicar factores y precios de mayoreo al instante.',
  'Si una terminal integrada pierde red, cambia a Terminal Externa / Manual para no detener la fila en mostrador.',
  'Revisa las alertas de stock mínimo antes de hacer tu pedido a proveedores para evitar quiebres de inventario.',
  'Usa los tickets en espera (PAUSADO) cuando un cliente olvide un producto y necesites atender al siguiente.',
  'Realiza retiros parciales de caja al superar tu límite configurado para mantener seguro el efectivo en mostrador.',
];

const LotusMascot2D = () => (
  <svg viewBox="0 0 96 96" className="w-20 h-20 shrink-0 drop-shadow-xs" aria-label="Mascota Lotus">
    <defs>
      <linearGradient id="lotusPetal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="100%" stopColor="#e11d48" />
      </linearGradient>
    </defs>
    {/* Pétalos laterales */}
    <ellipse cx="28" cy="54" rx="14" ry="22" transform="rotate(-28 28 54)" fill="#fda4af" />
    <ellipse cx="68" cy="54" rx="14" ry="22" transform="rotate(28 68 54)" fill="#fda4af" />
    {/* Pétalos traseros */}
    <ellipse cx="36" cy="40" rx="13" ry="22" transform="rotate(-14 36 40)" fill="#fb7185" />
    <ellipse cx="60" cy="40" rx="13" ry="22" transform="rotate(14 60 40)" fill="#fb7185" />
    {/* Pétalo central / carita */}
    <ellipse cx="48" cy="48" rx="22" ry="26" fill="url(#lotusPetal)" />
    {/* Base hoja */}
    <path d="M18 74 Q48 84 78 74 Q48 90 18 74 Z" fill="#10b981" />
    {/* Carita amigable */}
    <circle cx="40" cy="48" r="2.8" fill="#ffffff" />
    <circle cx="56" cy="48" r="2.8" fill="#ffffff" />
    <circle cx="40.8" cy="47.2" r="1" fill="#0f172a" />
    <circle cx="56.8" cy="47.2" r="1" fill="#0f172a" />
    <circle cx="35" cy="53" r="3" fill="#fecdd3" opacity="0.7" />
    <circle cx="61" cy="53" r="3" fill="#fecdd3" opacity="0.7" />
    <path d="M43 54 Q48 59 53 54" stroke="#ffffff" strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </svg>
);

const MODULE_META = {
  '/ventas/pos': { icon: ShoppingCart, color: 'text-rose-600 bg-rose-50 dark:bg-rose-950/50', desc: 'Cobro rápido, báscula y pagos mixtos' },
  '/ventas/caja': { icon: Receipt, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/50', desc: 'Turnos, retiros y Cortes X / Z' },
  '/ventas/reportes': { icon: BarChart3, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/50', desc: 'Historial de ventas y devoluciones' },
  '/ventas/clientes': { icon: Users, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/50', desc: 'Clientes, crédito y datos CFDI' },
  '/inventarios/productos': { icon: Package, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/50', desc: 'Catálogo, códigos y escalas' },
  '/inventarios/movimientos': { icon: Boxes, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/50', desc: 'Entradas, traspasos y Kardex' },
  '/inventarios/precios': { icon: Tags, color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/50', desc: 'Listas de precios y promociones' },
  '/configuracion/terminales': { icon: CreditCard, color: 'text-slate-700 bg-slate-100 dark:bg-slate-800', desc: 'Mercado Pago Point y externas' },
  '/monitoreo/sensores': { icon: Thermometer, color: 'text-teal-600 bg-teal-50 dark:bg-teal-950/50', desc: 'Cuartos fríos y refrigeradores' },
};

const DashboardHome = () => {
  const { user } = useAuth();
  const { activeEmpresa } = useUI();
  const { openTab } = useTabs();

  const perms = useMemo(() => (Array.isArray(user) ? user : []), [user]);
  const currentUser = perms[0] || {};
  const permSet = useMemo(() => new Set(perms.map((p) => p.ruta)), [perms]);

  const hasPerm = (rutas) => {
    const arr = Array.isArray(rutas) ? rutas : [rutas];
    return arr.some((r) => permSet.has(r));
  };

  const canPos = hasPerm(['/ventas/pos', '/ventas/caja']);
  const canInv = hasPerm(['/inventarios/productos', '/inventarios/movimientos', '/inventarios/almacenes']);
  const canVentasRep = hasPerm(['/ventas/pos', '/ventas/reportes', '/ventas/caja']);
  const canSensores = hasPerm('/monitoreo/sensores');

  const [turnoActivo, setTurnoActivo] = useState(null);
  const [alertasStock, setAlertasStock] = useState([]);
  const [ultimasVentas, setUltimasVentas] = useState([]);
  const [sensores, setSensores] = useState([]);
  const [loading, setLoading] = useState(false);

  const tipIndex = useMemo(() => new Date().getDate() % TIPS_DEL_DIA.length, []);

  const cargarWidgets = async () => {
    setLoading(true);
    try {
      const tasks = [];
      if (canPos) {
        tasks.push(
          api.get('/caja/turno-activo').then((d) => setTurnoActivo(d)).catch(() => setTurnoActivo(null))
        );
      }
      if (canInv) {
        tasks.push(
          api.get('/inventarios/alertas-stock').then((d) => setAlertasStock(Array.isArray(d) ? d : [])).catch(() => setAlertasStock([]))
        );
      }
      if (canVentasRep) {
        tasks.push(
          api.get('/pos/ventas?page=1&pageSize=5').then((d) => setUltimasVentas(d?.ventas || [])).catch(() => setUltimasVentas([]))
        );
      }
      if (canSensores) {
        tasks.push(
          api.get('/sensores/status').then((d) => setSensores(Array.isArray(d) ? d : [])).catch(() => setSensores([]))
        );
      }
      await Promise.all(tasks);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarWidgets();
  }, [activeEmpresa?.clave, perms.length]);

  const abrirModulo = (perm) => {
    const targetId = perm.ruta ? perm.ruta.replace(/^\//, '').replace(/\//g, '_') : String(perm.cve_modulo);
    openTab({
      id: targetId,
      label: perm.modulo,
      component: resolveModuleComponent(targetId, perm.modulo),
    });
  };

  const quickAccessPerms = perms.filter((p) => MODULE_META[p.ruta]);

  return (
    <div className="max-w-7xl mx-auto space-y-5 pb-8">
      {/* 1. Welcome Widget + Mascota 2D + Tip del Día + Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <LotusMascot2D />
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400">
                  Lotus POS & ERP
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Database size={12} className="text-rose-500" />
                  {activeEmpresa?.nombre_corto || 'Lotus Local'}
                </span>
                <span className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Store size={12} className="text-rose-500" />
                  Sucursal 101
                </span>
              </div>
              <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Hola, {currentUser?.descri || currentUser?.username || 'Usuario'}
              </h1>
              <div className="mt-2 flex items-start gap-2 bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/60 rounded-xl px-3 py-2 max-w-xl">
                <Sparkles size={15} className="text-amber-500 shrink-0 mt-0.5" />
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <strong className="text-slate-800 dark:text-slate-100">Tip del Día:</strong> {TIPS_DEL_DIA[tipIndex]}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={cargarWidgets}
            className="self-end sm:self-start p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Actualizar resumen"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin text-rose-600' : ''} />
          </button>
        </div>

        {/* Atajos Principales / Estado de Turno */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Estado Operativo
            </h2>
            {canPos ? (
              turnoActivo ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 rounded-full">
                      Turno Abierto #{turnoActivo.clave}
                    </span>
                    <span className="text-xs text-slate-500">{turnoActivo.caja?.nombre}</span>
                  </div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    ${Number(turnoActivo.resumen?.total_ventas_netas || 0).toFixed(2)}
                    <span className="text-xs font-normal text-slate-500 ml-1.5">ventas turno</span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Efectivo esperado en caja: <strong className="text-slate-800 dark:text-slate-200">${Number(turnoActivo.resumen?.efectivo_esperado || 0).toFixed(2)}</strong>
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <span className="inline-block text-xs font-semibold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 px-2.5 py-0.5 rounded-full">
                    Sin Turno Abierto
                  </span>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Abre un turno en Caja para comenzar a registrar ventas en mostrador.
                  </p>
                </div>
              )
            ) : (
              <p className="text-xs text-slate-500">
                Tienes {perms.length} módulo(s) autorizados en esta empresa.
              </p>
            )}
          </div>

          {hasPerm('/ventas/pos') && (
            <button
              onClick={() => abrirModulo(perms.find((p) => p.ruta === '/ventas/pos'))}
              className="mt-4 w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-xs"
            >
              <ShoppingCart size={15} />
              Ir al Punto de Venta (POS)
              <ArrowRight size={14} />
            </button>
          )}
        </div>
      </div>

      {/* 2. Quick Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {canVentasRep && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="text-[11px] font-semibold text-slate-500 uppercase">Ventas Recientes</div>
            <div className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{ultimasVentas.length}</div>
            <div className="text-[11px] text-slate-400 mt-0.5">Últimos tickets consultados</div>
          </div>
        )}
        {canInv && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="text-[11px] font-semibold text-slate-500 uppercase">Alertas Stock Bajo</div>
            <div className={`text-2xl font-bold mt-1 ${alertasStock.length > 0 ? 'text-amber-600' : 'text-emerald-600'}`}>
              {alertasStock.length}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">Productos en mínimo</div>
          </div>
        )}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
          <div className="text-[11px] font-semibold text-slate-500 uppercase">Módulos Activos</div>
          <div className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">{perms.length}</div>
          <div className="text-[11px] text-slate-400 mt-0.5">Permisos para esta empresa</div>
        </div>
        {canSensores && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
            <div className="text-[11px] font-semibold text-slate-500 uppercase">Sensores Activos</div>
            <div className="text-2xl font-bold text-teal-600 mt-1">
              {sensores.filter((s) => s.is_online).length}/{sensores.length}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">Equipos en línea</div>
          </div>
        )}
      </div>

      {/* 3. Quick Access Cards (Solo módulos autorizados) */}
      <div>
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
          Acceso Rápido a Módulos
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {quickAccessPerms.map((perm) => {
            const meta = MODULE_META[perm.ruta] || { icon: Package, color: 'text-slate-600 bg-slate-100', desc: perm.menu };
            const Icon = meta.icon;
            return (
              <button
                key={perm.cve_modulo}
                onClick={() => abrirModulo(perm)}
                className="text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-rose-400 dark:hover:border-rose-600 rounded-xl p-4 transition-all group shadow-2xs"
              >
                <div className="flex items-start justify-between">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${meta.color}`}>
                    <Icon size={18} />
                  </div>
                  <ArrowRight size={14} className="text-slate-300 group-hover:text-rose-600 transition-colors" />
                </div>
                <div className="mt-3 font-bold text-sm text-slate-800 dark:text-slate-100">{perm.modulo}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{meta.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Actividad Reciente + Alertas Stock + Sensor Quick View (según permisos) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {canVentasRep && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Clock size={14} className="text-rose-600" /> Actividad Reciente de Ventas
              </h3>
            </div>
            {ultimasVentas.length === 0 ? (
              <p className="text-xs text-slate-400 py-4 text-center">No hay ventas registradas todavía.</p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {ultimasVentas.map((v) => (
                  <div key={v.clave} className="py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200">{v.folio_venta}</span>
                      <span className="text-slate-400 ml-2">{new Date(v.fecha_hora).toLocaleString('es-MX')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {v.estatus_venta}
                      </span>
                      <span className="font-bold text-slate-900 dark:text-slate-100">${Number(v.total).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {canInv && (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-3">
              <AlertTriangle size={14} className="text-amber-500" /> Productos en Stock Mínimo
            </h3>
            {alertasStock.length === 0 ? (
              <p className="text-xs text-emerald-600 py-4 text-center">Todos los productos tienen existencia saludable.</p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-56 overflow-y-auto">
                {alertasStock.slice(0, 6).map((ex) => (
                  <div key={ex.clave} className="py-2 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-semibold text-slate-800 dark:text-slate-200">{ex.producto?.nombre}</div>
                      <div className="text-[11px] text-slate-400">{ex.almacen?.nombre}</div>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-amber-600">{Number(ex.stock_actual)}</span>
                      <span className="text-[11px] text-slate-400 ml-1">/ min {Number(ex.stock_minimo)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {canSensores && (
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 mb-3">
              <Thermometer size={14} className="text-teal-600" /> Sensor Quick View (Cuartos Fríos / Refrigeradores)
            </h3>
            {sensores.length === 0 ? (
              <p className="text-xs text-slate-400 py-2">No tienes sensores asignados en este momento.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {sensores.map((s) => (
                  <div key={s.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">{s.alias}</span>
                      {s.is_online ? <Wifi size={13} className="text-emerald-500" /> : <WifiOff size={13} className="text-slate-400" />}
                    </div>
                    <div className="mt-2 text-lg font-bold text-slate-900 dark:text-slate-100">
                      {s.cve_unidad === 'TEM'
                        ? `${Number(s.lectura?.temperatura || 0).toFixed(1)} °C`
                        : `${Number(s.lectura?.nivel_porcentual || 0).toFixed(0)} %`}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardHome;
