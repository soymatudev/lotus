import React from 'react';
import { X } from 'lucide-react';
import { useTabs } from '../context/TabsContext';

const TabContainer = () => {
  const { tabs, activeTab, setActiveTab, closeTab } = useTabs();

  if (tabs.length === 0) {
    return null;
  }

  return (
    <div className="bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center px-2 overflow-x-auto h-10 shrink-0 select-none">
      {tabs.map(tab => {
        const isActive = activeTab === tab.id;
        return (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2 px-3 py-1.5 text-xs font-medium cursor-pointer border-r border-slate-200 dark:border-slate-800 select-none min-w-[130px] max-w-[200px] justify-between group rounded-t-md transition-colors
              ${isActive
                ? 'bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-400 font-semibold border-t-2 border-t-rose-600 dark:border-t-rose-500 h-full'
                : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 hover:text-slate-800 dark:hover:text-slate-200'}
            `}
          >
            <span className="truncate">{tab.label}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                closeTab(tab.id);
              }}
              className="opacity-40 group-hover:opacity-100 hover:bg-rose-50 dark:hover:bg-slate-700 hover:text-rose-600 dark:hover:text-rose-300 rounded p-0.5 transition-all shrink-0"
              title="Cerrar pestaña"
            >
              <X size={13} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default TabContainer;
