import { api } from '../../../shared/services/ApiClient';

export const PosService = {
  getCajas: () => api.get('/caja'),
  getTurnoActivo: (cveCaja = null) => api.get(`/caja/turno-activo${cveCaja ? `?cve_caja=${cveCaja}` : ''}`),
  abrirTurno: (payload) => api.post('/caja/turnos/abrir', payload),

  getTickets: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return api.get(`/pos/tickets${qs ? `?${qs}` : ''}`);
  },
  crearTicket: (payload) => api.post('/pos/tickets', payload),
  agregarItem: (cveTicket, payload) => api.post(`/pos/tickets/${cveTicket}/items`, payload),
  actualizarItem: (cveTicket, itemId, payload) => api.put(`/pos/tickets/${cveTicket}/items/${itemId}`, payload),
  eliminarItem: (cveTicket, itemId) => api.delete(`/pos/tickets/${cveTicket}/items/${itemId}`),
  actualizarCabecera: (cveTicket, payload) => api.put(`/pos/tickets/${cveTicket}/estatus`, payload),
  cobrarTicket: (cveTicket, payload) => api.post(`/pos/tickets/${cveTicket}/cobrar`, payload),

  buscarProductos: (q, cveAlmacen = null) => {
    const params = new URLSearchParams({ q: q || '' });
    if (cveAlmacen) params.append('cve_almacen', cveAlmacen);
    return api.get(`/productos?${params.toString()}`);
  },
  buscarClientes: (q = '') => api.get(`/clientes?q=${encodeURIComponent(q)}`),
  getListasPrecios: () => api.get('/precios/listas'),

  getTerminales: () => api.get('/terminales'),
  iniciarCobroTerminal: (payload) => api.post('/terminales/cobrar', payload),
  confirmarCobroTerminal: (uuid, payload) => api.post(`/terminales/transacciones/${uuid}/confirmar`, payload),
  consultarEstadoTerminal: (uuid) => api.get(`/terminales/transacciones/${uuid}/estado`),
  cancelarIntentoTerminal: (uuid) => api.post(`/terminales/transacciones/${uuid}/cancelar`, {}),
};
