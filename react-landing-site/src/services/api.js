import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
    console.log('🔑 Sending request with token:', token.substring(0, 20) + '...');
  } else {
    console.log('⚠️ No token found in localStorage');
  }
  return config;
});

// Handle token expiration/invalid token errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      console.log('❌ Token invalid/expired - clearing localStorage');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Redirect to login if not already there
      if (window.location.pathname !== '/') {
        alert('Your session has expired. Please login again.');
        window.location.href = '/';
      }
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  getProfile: () => api.get('/auth/profile')
};

export const batteryAPI = {
  getAll: () => api.get('/batteries'),
  create: (data) => api.post('/batteries', data),
  update: (id, data) => api.put(`/batteries/${id}`, data),
  delete: (id) => api.delete(`/batteries/${id}`)
};

export const orderAPI = {
  getAll: () => api.get('/orders'),
  create: (data) => api.post('/orders', data),
  updateStatus: (id, status) => api.put(`/orders/${id}`, { status }),
  delete: (id) => api.delete(`/orders/${id}`)
};

export const shopkeeperAPI = {
  getAll: () => api.get('/shopkeepers'),
  create: (data) => api.post('/shopkeepers', data),
  update: (id, data) => api.put(`/shopkeepers/${id}`, data),
  delete: (id) => api.delete(`/shopkeepers/${id}`)
};

export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats')
};

export default api;
