import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000',
  withCredentials: (import.meta.env.VITE_API_WITH_CREDENTIALS ?? 'true') === 'true'
})

// AUTH
export const me = () => api.get('/api/users/me').then(r=>r.data)
export const login = (data) => api.post('/api/auth/login', data).then(r=>r.data)
export const register = (data) => api.post('/api/auth/register', data).then(r=>r.data)
export const logoutReq = () => api.post('/api/auth/logout').then(r=>r.data)

// PRODUCTS
export const listProducts = (params) => api.get('/api/products', { params }).then(r=>r.data)
export const getProduct = (id) => api.get(`/api/products/${id}`).then(r=>r.data)
export const createProduct = (data) => api.post('/api/products', data).then(r=>r.data)
export const deleteProduct = (id) => api.delete(`/api/products/${id}`).then(r=>r.data)

export const uploadImage = (file) => {
  const form = new FormData()
  form.append('file', file)
  return api.post('/api/uploads/image', form, { headers: { 'Content-Type':'multipart/form-data' }}).then(r=>r.data)
}
export const uploadVideo = (file) => {
  const form = new FormData()
  form.append('file', file)
  return api.post('/api/uploads/video', form, { headers: { 'Content-Type':'multipart/form-data' }}).then(r=>r.data)
}

// USERS (staff/customers list)
export const listUsers = () => api.get('/api/users').then(r=>r.data)
export const createUser = (data) => api.post('/api/users', data).then(r=>r.data)

// WAREHOUSES & INVENTORY
export const listWarehouses = () => api.get('/api/warehouses').then(r=>r.data)
export const createWarehouse = (data) => api.post('/api/warehouses', data).then(r=>r.data)
export const listStock = (productId) => api.get('/api/inventory/stock', { params:{ productId }}).then(r=>r.data)
export const adjustStock = (data) => api.post('/api/inventory/adjust', data).then(r=>r.data)

// ORDERS & COUPONS & SETTINGS
export const listOrders = () => api.get('/api/orders').then(r=>r.data)
export const listCoupons = () => api.get('/api/coupons').then(r=>r.data)
export const createCoupon = (data) => api.post('/api/coupons', data).then(r=>r.data)
export const getSettings = () => api.get('/api/settings').then(r=>r.data)
export const updateLogo = (data) => api.post('/api/settings/logo', data).then(r=>r.data)
export const updateFees = (data) => api.post('/api/settings/fees', data).then(r=>r.data)

export default api
