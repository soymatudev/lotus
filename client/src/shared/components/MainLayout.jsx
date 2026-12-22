import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import TabContainer from './TabContainer';
import EmpresasDrawer from './EmpresasDrawer';
import DashboardHome from '../../features/dashboard/components/DashboardHome';
import { useAuth } from '../hooks/useAuth';
import { useUI } from '../context/UIContext';
import { useTabs } from '../context/TabsContext';

const MainLayout = () => {
  const { user } = useAuth();
  const { isSidebarOpen, setSidebarOpen } = useUI();
  const { tabs, activeTab } = useTabs();

  const activeTabContent = tabs.find((tab) => tab.id === activeTab)?.component;

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans overflow-hidden transition-colors duration-200">
      <Sidebar userProfile={user} />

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
          {activeTabContent ? activeTabContent : <DashboardHome />}
        </main>
      </div>

      <EmpresasDrawer />
    </div>
  );
};

export default MainLayout;
