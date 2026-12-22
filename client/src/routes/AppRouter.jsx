import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useAuth } from '../shared/hooks/useAuth';

import LoginPage from '../features/auth/pages/LoginPage';
import DashboardPage from '../features/dashboard/pages/DashboardPage';
import AlmacenesPage from '../features/almacenes/pages/AlmacenesPage';
import EmpresasPage from '../features/empresas/pages/EmpresasPage';
import MarcasPage from '../features/marcas/pages/MarcasPage';
import ModulosPage from '../features/modulos/pages/ModulosPage';
import UsuariosPage from '../features/usuarios/pages/UsuariosPage';
import ProductosPage from '../features/productos/pages/ProductosPage';
import PreciosPromocionesPage from '../features/precios/pages/PreciosPromocionesPage';
import MovimientosPage from '../features/inventarios/pages/MovimientosPage';
import PosPage from '../features/pos/pages/PosPage';
import CajaTurnosPage from '../features/caja/pages/CajaTurnosPage';
import VentasReportesPage from '../features/ventas/pages/VentasReportesPage';
import ClientesPage from '../features/clientes/pages/ClientesPage';
import TerminalesPage from '../features/terminales/pages/TerminalesPage';
import SensoresDashboard from '../features/sensores/SensoresDashboard';

import ProtectedRoute from './ProtectedRoute';

const AppRouter = () => {
  const { loading } = useAuth();

  if (loading) {
    return <div>Cargando...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />

        <Route path="/seguridad/usuarios" element={<ProtectedRoute><UsuariosPage /></ProtectedRoute>} />
        <Route path="/seguridad/modulos" element={<ProtectedRoute><ModulosPage /></ProtectedRoute>} />
        <Route path="/seguridad/empresas" element={<ProtectedRoute><EmpresasPage /></ProtectedRoute>} />

        <Route path="/inventarios/productos" element={<ProtectedRoute><ProductosPage /></ProtectedRoute>} />
        <Route path="/inventarios/marcas" element={<ProtectedRoute><MarcasPage /></ProtectedRoute>} />
        <Route path="/inventarios/almacenes" element={<ProtectedRoute><AlmacenesPage /></ProtectedRoute>} />
        <Route path="/inventarios/movimientos" element={<ProtectedRoute><MovimientosPage /></ProtectedRoute>} />
        <Route path="/inventarios/precios" element={<ProtectedRoute><PreciosPromocionesPage /></ProtectedRoute>} />

        <Route path="/ventas/pos" element={<ProtectedRoute><PosPage /></ProtectedRoute>} />
        <Route path="/ventas/caja" element={<ProtectedRoute><CajaTurnosPage /></ProtectedRoute>} />
        <Route path="/ventas/reportes" element={<ProtectedRoute><VentasReportesPage /></ProtectedRoute>} />
        <Route path="/ventas/clientes" element={<ProtectedRoute><ClientesPage /></ProtectedRoute>} />

        <Route path="/configuracion/terminales" element={<ProtectedRoute><TerminalesPage /></ProtectedRoute>} />
        <Route path="/monitoreo/sensores" element={<ProtectedRoute><SensoresDashboard /></ProtectedRoute>} />

        <Route path="*" element={<div>404: Página no encontrada</div>} />
      </Routes>
    </Router>
  );
};

export default AppRouter;
