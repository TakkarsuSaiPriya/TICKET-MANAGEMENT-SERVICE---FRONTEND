import axiosInstance from './axiosInstance';
const ticketApi = { getAll: () => axiosInstance.get('/tickets'), getById: (id) => axiosInstance.get(`/tickets/${id}`), create: (xmlString) => axiosInstance.post('/tickets', xmlString, { headers: { 'Content-Type': 'application/xml' } }), update: (id, dto) => axiosInstance.put(`/tickets/${id}`, dto), delete: (id) => axiosInstance.delete(`/tickets/${id}`) };
export default ticketApi;
