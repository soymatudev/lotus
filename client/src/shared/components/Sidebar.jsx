import React from 'react';
import { Home, Box, Settings, Database, LayoutDashboard, Shield, ShoppingCart, Receipt, FileSpreadsheet, Thermometer, CreditCard, Tags, Users } from 'lucide-react';
import { useUI } from '../context/UIContext';
import MenuItem from './MenuItem';

const Sidebar = ({ userProfile }) => {
  const { isSidebarOpen } = useUI();
  const userData = Array.isArray(userProfile) ? userProfile[0] : userProfile;
  const MENU_ITEMS = buildMenuTree(userProfile);

  return (
    <aside
      className={`
        bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 shadow-xs z-40 flex flex-col transition-all duration-300
        ${isSidebarOpen ? 'w-64' : 'w-0 overflow-hidden'}
        fixed md:relative h-full select-none
      `}
    >
      <div className="px-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3 h-14 bg-slate-50/50 dark:bg-slate-900">
        <div className="w-7 h-7 rounded-md bg-slate-800 dark:bg-slate-700 text-white font-bold text-xs flex items-center justify-center shrink-0">
          {userData?.username?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div className="flex flex-col min-w-0">
          <span className="font-semibold text-xs text-slate-800 dark:text-slate-200 truncate">
            {userData?.descri || userData?.username || 'Usuario'}
          </span>
          <span className="text-[10px] text-slate-500 dark:text-slate-400">
            Sucursal Central (101)
          </span>
        </div>
      </div>

      <div className="overflow-y-auto flex-1 py-3 px-2 space-y-0.5">
        {MENU_ITEMS.map(item => (
          <MenuItem
            key={item.id}
            item={item}
          />
        ))}
      </div>

      <div className="p-2.5 text-[11px] text-slate-400 dark:text-slate-500 border-t border-slate-200 dark:border-slate-800 text-center font-medium bg-slate-50/50 dark:bg-slate-900">
        Lotus v2.0
      </div>
    </aside>
  );
};

const buildMenuTree = (menuData) => {
  if (!Array.isArray(menuData)) return [];
  const menuTree = [];

  const iconMap = {
    'inicio': Home,
    'inventarios': Box,
    'productos': Box,
    'almacenes': Database,
    'precios': Tags,
    'promociones': Tags,
    'seguridad': Shield,
    'ventas': ShoppingCart,
    'administracion': LayoutDashboard,
    'reportes': Database,
    'pos': ShoppingCart,
    'caja': Receipt,
    'terminales': CreditCard,
    'clientes': Users,
    'facturacion': FileSpreadsheet,
    'monitoreo': Thermometer,
    'sensores': Thermometer,
    'configuracion': Settings,
    'default': Box,
  };

  menuData.forEach(row => {
    if (!row.menu) return;
    const pathParts = row.menu.split('.');
    let currentLevel = menuTree;
    let accumulatedPath = [];

    pathParts.forEach((part, index) => {
      const partSlug = part.toLowerCase().trim().replace(/\s+/g, '_');
      accumulatedPath.push(partSlug);
      const fullNodeId = accumulatedPath.join('_');
      const isLastPart = index === pathParts.length - 1;

      let existingItem = currentLevel.find(item => item.id === fullNodeId);

      if (!existingItem) {
        existingItem = {
          id: fullNodeId,
          label: part.trim(),
          icon: iconMap[partSlug] || iconMap['default'],
          children: []
        };
        currentLevel.push(existingItem);
      }

      if (isLastPart) {
        existingItem.label = row.modulo || part.trim();
        existingItem.route = row.ruta;
        existingItem.cve_modulo = row.cve_modulo;
        existingItem.componentId = row.ruta ? row.ruta.replace(/^\//, '').replace(/\//g, '_') : fullNodeId;
        delete existingItem.children;
      } else {
        currentLevel = existingItem.children;
      }
    });
  });

  return menuTree;
};

export default Sidebar;
