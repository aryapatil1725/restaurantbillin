import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests if available
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// API endpoints
export const menuAPI = {
  getCategories: () => api.get('/menu/categories'),
  getMenuItems: () => api.get('/menu'),
  getMenuItemsByCategory: (categoryId) => api.get(`/menu/category/${categoryId}`),
  createMenuItem: (data) => api.post('/menu', data),
  updateMenuItem: (id, data) => api.put(`/menu/${id}`, data),
  deleteMenuItem: (id) => api.delete(`/menu/${id}`),
  createCategory: (data) => api.post('/menu/categories', data),
  updateCategory: (id, data) => api.put(`/menu/categories/${id}`, data),
  deleteCategory: (id) => api.delete(`/menu/categories/${id}`),
};

export const orderAPI = {
  getOrders: () => api.get('/orders'),
  getOrderById: (id) => api.get(`/orders/${id}`),
  getMyOrders: (customerId) => api.get(`/orders?customer=${customerId}`),
  createOrder: (data) => api.post('/orders', data),
  updateOrderStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
  deleteOrder: (id) => api.delete(`/orders/${id}`),
};

export const tableAPI = {
  getTables: () => api.get('/tables'),
  getTableById: (id) => api.get(`/tables/${id}`),
  createTable: (data) => api.post('/tables', data),
  updateTable: (id, data) => api.put(`/tables/${id}`, data),
  updateTableStatus: (id, status) => api.put(`/tables/${id}/status`, { status }),
  deleteTable: (id) => api.delete(`/tables/${id}`),
  getReservations: () => api.get('/tables/reservations'),
  createReservation: (data) => api.post('/tables/reservations', data),
};

export const inventoryAPI = {
  getInventory: () => api.get('/inventory'),
  getInventoryItem: (id) => api.get(`/inventory/${id}`),
  createInventoryItem: (data) => api.post('/inventory', data),
  updateInventoryItem: (id, data) => api.put(`/inventory/${id}`, data),
  deleteInventoryItem: (id) => api.delete(`/inventory/${id}`),
  addStock: (id, quantity, notes) => api.post(`/inventory/${id}/add`, { quantity, notes }),
  removeStock: (id, quantity, notes) => api.post(`/inventory/${id}/remove`, { quantity, notes }),
  getLowStockItems: () => api.get('/inventory/low-stock'),
};

export const billAPI = {
  getBills: () => api.get('/bills'),
  getBillById: (id) => api.get(`/bills/${id}`),
  createBill: (data) => api.post('/bills', data),
  updateBillStatus: (id, status) => api.put(`/bills/${id}/status`, { status }),
};

export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
  getRevenueData: (period) => api.get(`/dashboard/revenue?period=${period}`),
  getTopItems: () => api.get('/dashboard/top-items'),
  getRecentOrders: () => api.get('/dashboard/recent-orders'),
};

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
};
