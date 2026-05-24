import axiosInstance from './axiosInstance';
const authApi = { login: (credentials) => axiosInstance.post('/auth/login', credentials), register: (userData) => axiosInstance.post('/auth/register', userData) };
export default authApi;
