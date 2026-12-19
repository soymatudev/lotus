import { api } from '../../../shared/services/ApiClient';

const AUTH_ENDPOINT = '/auth';
const PERMISOS_ENDPOINT = '/permisos';

export const UsuariosService = {
  getPaginated: async (page, pageSize, descri) => {
    const params = new URLSearchParams();
    if (page) params.append('page', page);
    if (pageSize) params.append('pageSize', pageSize);
    if (descri) params.append('descri', descri);
    return api.get(`${AUTH_ENDPOINT}/users/paginated?${params.toString()}`);
  },

  create: async (payload) => {
    return api.post(`${AUTH_ENDPOINT}/register`, payload);
  },

  update: async (cve, payload) => {
    return api.put(`${AUTH_ENDPOINT}/profile/${cve}`, payload);
  },

  getById: async (cve) => {
    return api.get(`${AUTH_ENDPOINT}/users/${cve}`);
  },

  delete: async (cve) => {
    return api.delete(`${AUTH_ENDPOINT}/users/${cve}`);
  },

  getPlantillasPermisos: async () => {
    return api.get(`${PERMISOS_ENDPOINT}/plantillas`);
  },
};
