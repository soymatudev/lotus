import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAuth } from '../shared/hooks/useAuth';

// Páginas Core y Catálogos Base
import LoginPage from '../features/auth/pages/LoginPage';
import DashboardPage from '../features/dashboard/pages/DashboardPage';
import AlmacenesPage from '../features/almacenes/pages/AlmacenesPage';
import EmpresasPage from '../features/empresas/pages/EmpresasPage';
import MarcasPage from '../features/marcas/pages/MarcasPage';
import ModulosPage from '../features/modulos/pages/ModulosPage';
import UsuariosPage from '../features/usuarios/pages/UsuariosPage';

// Add-on Opcional: Sensores
import SensoresDashboard from '../features/sensores/SensoresDashboard';

// Componentes de ruta
import ProtectedRoute from './ProtectedRoute';

const AppRouter = () => {
  const { loading } = useAuth();

  if (loading) {
    return <div>Cargando...</div>;
  }

  return (
    <Router>
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/login" element={<LoginPage />} />

        {/* Rutas Protegidas */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/almacenes"
          element={
            <ProtectedRoute>
              <AlmacenesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/empresas"
          element={
            <ProtectedRoute>
              <EmpresasPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/marcas"
          element={
            <ProtectedRoute>
              <MarcasPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/modulos"
          element={
            <ProtectedRoute>
              <ModulosPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/usuarios"
          element={
            <ProtectedRoute>
              <UsuariosPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/sensores"
          element={
            <ProtectedRoute>
              <SensoresDashboard />
            </ProtectedRoute>
          }
        />

        {/* Ruta para cuando no se encuentra la página */}
        <Route path="*" element={<div>404: Página no encontrada</div>} />
      </Routes>
    </Router>
  );
};

export default AppRouter;
