import axios from 'axios';

const laravelApi = axios.create({
  baseURL: import.meta.env.VITE_LARAVEL_API_URL || 'http://127.0.0.1:8000/api',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

// Attach Bearer token automatically for authenticated calls
laravelApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const djangoApi = axios.create({
  baseURL: import.meta.env.VITE_DJANGO_API_URL || 'http://127.0.0.1:8001/api/django',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
});

djangoApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default laravelApi;
