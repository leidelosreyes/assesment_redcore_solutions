import api from './index.ts';

export interface Role {
  id: number;
  name: string;
  description?: string;
}

export const RoleService = {
  getAll: () => api.get('/api/v1/role/index'),
  getById: (id: number) => api.get(`/api/v1/role/show/${id}`),
  create: (data: Role) => api.post('/api/v1/role/create', data),
  update: (id: number, data: Role) => api.put(`/api/v1/role/update/${id}`, data),
  delete: (id: number) => api.delete(`/api/v1/role/destroy/${id}`),
};
