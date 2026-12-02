import api from "./api";

// As pastas da API respondem em "/recurso/". Mantemos a barra final para
// evitar redirecionamento do servidor (que derrubaria o CORS em POST/PUT/DELETE).
export const createService = (endpoint) => ({
  getAll: async () => (await api.get(endpoint))?.dados ?? [],
  getById: async (id) => (await api.get(`${endpoint}?id=${id}`))?.dados ?? null,
  create: (data) => api.post(endpoint, data),
  update: (id, data) => api.put(`${endpoint}?id=${id}`, data),
  remove: (id) => api.delete(`${endpoint}?id=${id}`),
});
