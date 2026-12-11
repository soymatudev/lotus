import React, { useState, useEffect, useRef } from 'react';
import { Menu, Sun, Moon, LogOut, Flower2, Building2, ChevronRight } from 'lucide-react';
import { useUI } from '../context/UIContext';
import { useAuth } from '../hooks/useAuth';

const Header = () => {
  const { isSidebarOpen, setSidebarOpen, theme, toggleTheme, activeEmpresa, setEmpresasDrawerOpen } = useUI();
  const { logout, user } = useAuth();
  const [isUserMenuOpen, setUserMenuOpen] = useState(false);
  const menuRef = useRef(null);

  const currentUser = Array.isArray(user) ? user[0] : user;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <header className="h-14 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-4 shrink-0 shadow-xs z-20 transition-colors duration-200">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(!isSidebarOpen)}
          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 transition-colors focus:outline-none"
          title="Menú"
        >
          <Menu size={20} />
        </button>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center text-white shrink-0">
            <Flower2 size={18} />
          </div>
          <span className="font-bold text-base text-slate-900 dark:text-slate-100 hidden sm:block">
            Lotus <span className="text-xs font-medium text-slate-500 dark:text-slate-400 ml-1">POS & ERP</span>
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">

        {/* Toggle de Tema (Claro / Oscuro) */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors focus:outline-none flex items-center gap-1.5 text-xs font-medium"
          title={theme === 'light' ? 'Cambiar a Modo Oscuro' : 'Cambiar a Modo Claro'}
        >
          {theme === 'light' ? (
            <>
              <Moon size={16} />
              <span className="hidden md:inline">Oscuro</span>
            </>
          ) : (
            <>
              <Sun size={16} />
              <span className="hidden md:inline">Claro</span>
            </>
          )}
        </button>

        {/* Menú de Usuario */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setUserMenuOpen(!isUserMenuOpen)}
            className="flex items-center gap-2 p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors focus:outline-none"
          >
            <div className="w-7 h-7 rounded-full bg-slate-800 dark:bg-slate-700 text-white flex items-center justify-center font-semibold text-xs">
              {currentUser?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
            <span className="text-xs font-medium text-slate-700 dark:text-slate-200 hidden sm:inline">
              {currentUser?.username || 'Usuario'}
            </span>
          </button>

          {isUserMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-lg py-1 z-50 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100">
              <div className="px-4 py-2 text-xs text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-700">
                Usuario
                <strong className="block text-sm text-slate-900 dark:text-slate-100 font-semibold truncate mt-0.5">
                  {currentUser?.descri || currentUser?.username}
                </strong>
              </div>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  logout();
                }}
                className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-slate-700/60 transition-colors"
              >
                <LogOut size={14} />
                Cerrar Sesión
              </a>
            </div>
          )}
        </div>

        {/* Botón Selector de Empresa / BD (Abre Sidebar Derecho) */}
        <button
          onClick={() => setEmpresasDrawerOpen(true)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-slate-800 border border-rose-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-rose-100 dark:hover:bg-slate-700 transition-all focus:outline-none text-xs font-semibold"
          title="Seleccionar Empresa / Base de Datos"
        >
          <Building2 size={16} className="text-rose-600 dark:text-rose-400 shrink-0" />
          <div className="flex flex-col text-left hidden sm:flex">
            <span className="text-[10px] text-slate-400 font-medium leading-none">Empresa Activa</span>
            <span className="text-xs font-bold text-slate-800 dark:text-slate-100 leading-tight truncate max-w-[140px]">
              {activeEmpresa?.nombre_corto || activeEmpresa?.razon_social || 'Cargando...'}
            </span>
          </div>
          <ChevronRight size={14} className="text-slate-400 shrink-0" />
        </button>
      </div>
    </header>
  );
};

export default Header;
