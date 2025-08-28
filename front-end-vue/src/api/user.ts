import api from './index.ts'; // your Axios instance

export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;
  password_confirmation?: string; // required for Laravel validation
  role_id?: number;               // include role if your API needs it
}

export const UserService = {
  getAll: () => api.get('/api/v1/user/index'),
  getById: (id: number) => api.get(`/api/v1/user/show/${id}`),
  create: (data: User) => api.post('/api/v1/user/create', data),
  update: (id: number, data: User) => api.put(`/api/v1/user/update/${id}`, data),
  delete: (id: number) => api.delete(`/api/v1/user/destroy/${id}`),
};
