import React from 'react';
import { Home, Box, Settings, Database, LayoutDashboard } from 'lucide-react';
import { useUI } from '../context/UIContext';
import MenuItem from './MenuItem';

const Sidebar = ({ userProfile }) => {
  const { isSidebarOpen } = useUI();
  const userData = userProfile[0];
  const MENU_ITEMS = buildMenuTree(userProfile);

  return (
    <aside
      className={`
        bg-gray-800 shadow-lg z-40 flex flex-col transition-all duration-300
        ${isSidebarOpen ? 'w-64' : 'w-0'}
        fixed md:relative h-full
      `}
    >
      <div className="p-0 border-b border-gray-700 flex items-center gap-3 h-14">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl truncate">
          {userData?.username?.charAt(0).toUpperCase() || 'U'}
        </div>
        <span className="font-bold text-lg text-gray-200 truncate">{userData?.clave}-{userData?.descri || 'Usuario'}</span>
      </div>

      <div className="overflow-y-auto flex-1 py-4">
        {MENU_ITEMS.map(item => (
          <MenuItem
            key={item.id}
            item={item}
          />
        ))}
      </div>

      <div className="p-0 text-xs text-gray-500 border-t border-gray-700 text-center h-10 truncate">
        v1.0.0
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
    'seguridad': Settings,
    'ventas': Box,
    'administracion': LayoutDashboard,
    'reportes': Database,
    'dashboard': LayoutDashboard,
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
      // ID único acumulado del nodo (ej: "inventarios_reportes" vs "ventas_reportes")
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
        // En el nodo hoja, se usa la descripción real del módulo y la ruta única
        existingItem.label = row.modulo || part.trim();
        existingItem.route = row.ruta;
        existingItem.cve_modulo = row.cve_modulo;
        existingItem.componentId = row.ruta ? row.ruta.replace(/^\//, '').replace(/\//g, '_') : fullNodeId;
        delete existingItem.children; // Los nodos hoja no tienen hijos
      } else {
        currentLevel = existingItem.children;
      }
    });
  });

  return menuTree;
};

export default Sidebar;
