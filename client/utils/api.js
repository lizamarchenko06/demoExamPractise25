import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const sessionId = localStorage.getItem('sessionId');
  if (sessionId) {
    config.headers.Authorization = sessionId;
  }
  return config;
});

export const authAPI = {
  register: (userData) => api.post('/register', userData),
  login: (credentials) => api.post('/login', credentials),
  checkAuth: () => api.get('/check-auth'),
};

export const carsAPI = {
  getCars: () => api.get('/cars'),
};

export const applicationsAPI = {
  create: (applicationData) => api.post('/applications', applicationData),
  getMyApplications: () => api.get('/applications'),
};

export const adminAPI = {
  getAllApplications: () => api.get('/admin/applications'),
  updateApplication: (id, data) => api.put(`/admin/applications/${id}`, data),
};

export default api;