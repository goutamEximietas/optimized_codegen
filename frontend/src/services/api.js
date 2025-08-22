import axios from 'axios';
import { useAuth } from '../components/AuthProvider';

const api = axios.create({
  baseURL: '/api/v1',
});

// Axios interceptor to attach token
api.interceptors.request.use(
  (config) => {
    const tokens = localStorage.getItem('authTokens');
    if (tokens) {
      const { access_token } = JSON.parse(tokens);
      config.headers.Authorization = `Bearer ${access_token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle 401 and token refresh could be added here

export default api;
