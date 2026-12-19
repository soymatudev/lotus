import { api } from '../../../shared/services/ApiClient';

export const AuthService = {
  loginUser: async (userData) => {
    return api.post('/auth/login', userData);
  },

  registerUser: async (userData) => {
    return api.post('/auth/register', userData);
  },

  logoutUser: async () => {
    return api.post('/auth/logout');
  },

  getProfile: async (cveEmpresa = null) => {
    const qs = cveEmpresa ? `?cve_empresa=${encodeURIComponent(cveEmpresa)}` : '';
    return api.get(`/auth/profile${qs}`);
  },

  updateUser: async (cve, userData) => {
    return api.put(`/auth/profile/${cve}`, userData);
  },
};
