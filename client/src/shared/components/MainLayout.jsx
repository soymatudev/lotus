import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import TabContainer from './TabContainer';
import EmpresasDrawer from './EmpresasDrawer';
import { useAuth } from '../hooks/useAuth';
import { useUI } from '../context/UIContext';
import { useTabs } from '../context/TabsContext';
import { Flower2, Store, Database } from 'lucide-react';

const MainLayout = () => {
  const { user } = useAuth();
  const { isSidebarOpen, setSidebarOpen, activeEmpresa } = useUI();
  const { tabs, activeTab } = useTabs();

  const activeTabContent = tabs.find(tab => tab.id === activeTab)?.component;
  const currentUser = Array.isArray(user) ? user[0] : user;

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans overflow-hidden transition-colors duration-200">
      
      <Sidebar 
        userProfile={user}
      />

      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/30 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        
        <TabContainer />

        <main className="flex-1 overflow-y-auto bg-slate-100/60 dark:bg-slate-950 relative p-4">
          {activeTabContent ? (
            activeTabContent
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 dark:text-slate-400 select-none">
              <div className="w-16 h-16 rounded-2xl bg-rose-600 text-white flex items-center justify-center mb-4 shadow-sm">
                <Flower2 size={36} />
              </div>
              <h2 className="text-2xl font-bold mb-1 text-slate-900 dark:text-slate-100">
                Lotus POS & ERP
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-sm text-center mb-5">
                Bienvenido, <span className="font-semibold text-slate-800 dark:text-slate-200">{currentUser?.descri || currentUser?.username}</span>. Selecciona un módulo del menú lateral para comenzar.
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300 shadow-2xs">
                  <Database size={14} className="text-rose-600 dark:text-rose-400" />
                  <span>Entorno BD: <strong className="text-slate-800 dark:text-slate-200 font-semibold">{activeEmpresa?.nombre_corto || 'Lotus Local'} ({activeEmpresa?.db_local || 'lotus'})</strong></span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300 shadow-2xs">
                  <Store size={14} className="text-rose-600 dark:text-rose-400" />
                  <span>Sucursal: <strong className="text-slate-800 dark:text-slate-200 font-semibold">Sucursal Central (101)</strong></span>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Drawer desplegable lateral derecho de Empresas / Bases de Datos */}
      <EmpresasDrawer />
    </div>
  );
};

export default MainLayout;
