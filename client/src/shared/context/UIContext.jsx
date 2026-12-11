import React, { createContext, useState, useContext, useEffect } from 'react';

const UIContext = createContext();

export const useUI = () => {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
};

export const UIProvider = ({ children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [isEmpresasDrawerOpen, setEmpresasDrawerOpen] = useState(false);
  const [activeEmpresa, setActiveEmpresaState] = useState(() => {
    const saved = localStorage.getItem('lotus_active_empresa');
    return saved ? JSON.parse(saved) : null;
  });

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('lotus_theme') || 'light';
  });

  useEffect(() => {
    localStorage.setItem('lotus_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const setActiveEmpresa = (empresa) => {
    setActiveEmpresaState(empresa);
    if (empresa) {
      localStorage.setItem('lotus_active_empresa', JSON.stringify(empresa));
    } else {
      localStorage.removeItem('lotus_active_empresa');
    }
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const value = {
    isSidebarOpen,
    setSidebarOpen,
    isEmpresasDrawerOpen,
    setEmpresasDrawerOpen,
    activeEmpresa,
    setActiveEmpresa,
    theme,
    setTheme,
    toggleTheme,
  };

  return (
    <UIContext.Provider value={value}>
      {children}
    </UIContext.Provider>
  );
};
