import API from './axios';

// Auth
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  forgotPassword: (email) => API.post('/auth/forgot-password', { email }),
  resetPassword: (data) => API.post('/auth/reset-password', data),
};

// Products
export const productAPI = {
  getAll: (params) => API.get('/products', { params }),
  getById: (id) => API.get(`/products/${id}`),
  getNewArrivals: () => API.get('/products/new-arrivals'),
  getTopDeals: () => API.get('/products/top-deals'),
  create: (data) => API.post('/products', data),
  update: (id, data) => API.put(`/products/${id}`, data),
  delete: (id) => API.delete(`/products/${id}`),
};

// Categories
export const categoryAPI = {
  getAll: () => API.get('/categories'),
  create: (data) => API.post('/categories', data),
  update: (id, data) => API.put(`/categories/${id}`, data),
  delete: (id) => API.delete(`/categories/${id}`),
};

// Cart
export const cartAPI = {
  get: () => API.get('/cart'),
  add: (data) => API.post('/cart/add', data),
  update: (productId, quantity) => API.put(`/cart/update/${productId}`, null, { params: { quantity } }),
  remove: (productId) => API.delete(`/cart/remove/${productId}`),
};

// Wishlist
export const wishlistAPI = {
  get: () => API.get('/wishlist'),
  getCount: () => API.get('/wishlist/count'),
  add: (productId) => API.post('/wishlist/add', { productId }),
  remove: (productId) => API.delete(`/wishlist/remove/${productId}`),
  moveToCart: (productId) => API.post(`/wishlist/move-to-cart/${productId}`),
};

// Orders
export const orderAPI = {
  create: (data) => API.post('/orders', data),
  getAll: () => API.get('/orders'),
  getById: (id) => API.get(`/orders/${id}`),
  cancel: (id) => API.put(`/orders/${id}/cancel`),
};

// Payment
export const paymentAPI = {
  create: (orderId) => API.post('/payment/create', { orderId }),
  verify: (data) => API.post('/payment/verify', data),
};

// User
export const userAPI = {
  getProfile: () => API.get('/users/profile'),
  updateProfile: (data) => API.put('/users/profile', data),
  changePassword: (data) => API.put('/users/change-password', data),
  getAddresses: () => API.get('/users/addresses'),
  addAddress: (data) => API.post('/users/addresses', data),
  deleteAddress: (id) => API.delete(`/users/addresses/${id}`),
};

// Admin
export const adminAPI = {
  getDashboard: () => API.get('/admin/dashboard'),
  getUsers: () => API.get('/admin/users'),
  blockUser: (id) => API.put(`/admin/users/${id}/block`),
  unblockUser: (id) => API.put(`/admin/users/${id}/unblock`),
  getOrders: () => API.get('/admin/orders'),
  updateOrderStatus: (id, status) => API.put(`/admin/orders/${id}/status`, { status }),
};
