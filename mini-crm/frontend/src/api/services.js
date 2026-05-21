import client from './client';

export const authApi = {
  login: (data) => client.post('/auth/login', data),
  me: () => client.get('/auth/me'),
};

export const customerApi = {
  list: (params) => client.get('/customers', { params }),
  trash: (params) => client.get('/customers/trash', { params }),
  detail: (id) => client.get(`/customers/${id}`),
  create: (formData) =>
    client.post('/customers', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  update: (id, formData) =>
    client.put(`/customers/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  softDelete: (id) => client.delete(`/customers/${id}`),
  restore: (id) => client.patch(`/customers/${id}/restore`),
  hardDelete: (id) => client.delete(`/customers/${id}/permanent`),
};

export const interactionApi = {
  listByCustomer: (customerId) => client.get(`/interactions/customer/${customerId}`),
  create: (data) => client.post('/interactions', data),
  update: (id, data) => client.put(`/interactions/${id}`, data),
  remove: (id) => client.delete(`/interactions/${id}`),
};

export const userApi = {
  list: () => client.get('/users'),
  create: (data) => client.post('/users', data),
  update: (id, data) => client.put(`/users/${id}`, data),
  remove: (id) => client.delete(`/users/${id}`),
};
