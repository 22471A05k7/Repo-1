import axios from 'axios';

const API_URL = 'http://localhost:8083/api/tenants';

export const getTenants = () => axios.get(API_URL);
export const getTenant = (id) => axios.get(`${API_URL}/${id}`);
export const createTenant = (tenant) => axios.post(API_URL, tenant);
export const updateTenant = (id, tenant) => axios.put(`${API_URL}/${id}`, tenant);
export const deleteTenant = (id) => axios.delete(`${API_URL}/${id}`);
