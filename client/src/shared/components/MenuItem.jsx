import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Flower2 } from 'lucide-react';
import { useTabs } from '../context/TabsContext';

import AlmacenesPage from '../../features/almacenes/pages/AlmacenesPage';
import ModulosPage from '../../features/modulos/pages/ModulosPage';
import UsuariosPage from '../../features/usuarios/pages/UsuariosPage';
import EmpresasPage from '../../features/empresas/pages/EmpresasPage';
import MarcasPage from '../../features/marcas/pages/MarcasPage';
import SensoresDashboard from '../../features/sensores/SensoresDashboard';

const componentMap = {
  seguridad_usuarios: <UsuariosPage />,
  seguridad_modulos: <ModulosPage />,
  seguridad_empresas: <EmpresasPage />,
  empresas: <EmpresasPage />,
  almacenes: <AlmacenesPage />,
  inventarios_almacenes: <AlmacenesPage />,
  marcas: <MarcasPage />,
  inventarios_marcas: <MarcasPage />,
  sensores: <SensoresDashboard />,
  monitoreo_sensores: <SensoresDashboard />,
};

const NotImplemented = ({ label }) => (
  <div className="flex flex-col items-center justify-center h-full p-8 text-slate-400 dark:text-slate-500">
    <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-800 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-3">
      <Flower2 size={28} />
    </div>
    <h2 className="text-lg font-semibold mb-1 text-slate-800 dark:text-slate-200">Módulo Lotus</h2>
    <p className="text-xs text-center max-w-xs text-slate-500 dark:text-slate-400">
      La vista para <span className="font-semibold text-rose-600 dark:text-rose-400">{label}</span> se encuentra disponible para integración.
    </p>
  </div>
);

const MenuItem = ({ item, depth = 0 }) => {
  const [isOpen, setIsOpen] = useState(depth === 0);
  const { openTab, activeTab } = useTabs();
  const hasChildren = item.children && item.children.length > 0;

  const targetId = item.componentId || item.id;
  const isActive = !hasChildren && activeTab === targetId;

  const handleClick = () => {
    if (hasChildren) {
      setIsOpen(!isOpen);
    } else {
      const componentToRender = componentMap[targetId] || <NotImplemented label={item.label} />;

      openTab({
        id: targetId,
        label: item.label,
        component: componentToRender,
      });
    }
  };

  return (
    <div className="select-none text-slate-700 dark:text-slate-300">
      <div
        className={`
          flex items-center justify-between px-3 py-2 cursor-pointer transition-colors duration-150 rounded-lg text-xs font-medium my-0.5
          ${isActive
            ? 'bg-rose-50 dark:bg-slate-800 text-rose-700 dark:text-rose-400 font-semibold border-l-3 border-rose-600 dark:border-rose-500'
            : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
          }
        `}
        style={{ paddingLeft: `${depth * 0.85 + 0.75}rem` }}
        onClick={handleClick}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {item.icon && (
            <item.icon
              size={15}
              className={`${isActive ? 'text-rose-600 dark:text-rose-400' : 'text-slate-400 dark:text-slate-500'} shrink-0`}
            />
          )}
          <span className="truncate">{item.label}</span>
        </div>
        {hasChildren && (
          <span className="text-slate-400 dark:text-slate-500 shrink-0">
            {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </span>
        )}
      </div>

      {hasChildren && isOpen && (
        <div className="overflow-hidden transition-all duration-150 border-l border-slate-200 dark:border-slate-800 ml-3.5 my-0.5 space-y-0.5">
          {item.children.map(child => (
            <MenuItem
              key={child.id}
              item={child}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuItem;
