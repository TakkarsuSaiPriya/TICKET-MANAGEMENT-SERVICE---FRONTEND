import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: localStorage.getItem('base_url') || 'http://localhost:8081', // ← fixed
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwt_token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('jwt_token');
      localStorage.removeItem('username');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export const updateBaseURL = (url) => {
  const clean = url.trim().replace(/\/$/, '');
  axiosInstance.defaults.baseURL = clean;
  localStorage.setItem('base_url', clean);
};

export const getBaseURL = () => axiosInstance.defaults.baseURL;

export default axiosInstance;
