import api from './axios'

// Auth
export const adminLogin = async (credentials) => {
  const { data } = await api.post('/api/admin/login', credentials)
  return data
}

export const getAdminProfile = async () => {
  const { data } = await api.get('/api/admin/profile')
  return data
}

// Dashboard
export const getDashboardStats = async () => {
  const { data } = await api.get('/api/admin/dashboard/stats')
  return data
}

export const getRevenueChart = async (period = '7d') => {
  const { data } = await api.get(`/api/admin/dashboard/revenue?period=${period}`)
  return data
}

// Products
export const adminGetProducts = async (params = {}) => {
  const { data } = await api.get('/api/admin/products', { params })
  return data
}

export const adminGetProduct = async (id) => {
  const { data } = await api.get(`/api/admin/products/${id}`)
  return data
}

export const adminCreateProduct = async (formData) => {
  const { data } = await api.post('/api/admin/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data
}

export const adminUpdateProduct = async (id, formData) => {
  const { data } = await api.put(`/api/admin/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data
}

export const adminDeleteProduct = async (id) => {
  const { data } = await api.delete(`/api/admin/products/${id}`)
  return data
}

export const adminToggleProductField = async (id, field, value) => {
  const { data } = await api.patch(`/api/admin/products/${id}/toggle`, { field, value })
  return data
}

// Categories
export const adminGetCategories = async () => {
  const { data } = await api.get('/api/admin/categories')
  return data
}

export const adminCreateCategory = async (formData) => {
  const { data } = await api.post('/api/admin/categories', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data
}

export const adminUpdateCategory = async (id, formData) => {
  const { data } = await api.put(`/api/admin/categories/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data
}

export const adminDeleteCategory = async (id) => {
  const { data } = await api.delete(`/api/admin/categories/${id}`)
  return data
}

// Orders
export const adminGetOrders = async (params = {}) => {
  const { data } = await api.get('/api/admin/orders', { params })
  return data
}

export const adminGetOrder = async (id) => {
  const { data } = await api.get(`/api/admin/orders/${id}`)
  return data
}

export const adminUpdateOrderStatus = async (id, status) => {
  const { data } = await api.patch(`/api/admin/orders/${id}/status`, { status })
  return data
}

export const adminExportOrders = async (params = {}) => {
  const response = await api.get('/api/admin/orders/export', { params, responseType: 'blob' })
  return response
}

// Blogs
export const adminGetBlogs = async (params = {}) => {
  const { data } = await api.get('/api/admin/blogs', { params })
  return data
}

export const adminGetBlog = async (id) => {
  const { data } = await api.get(`/api/admin/blogs/${id}`)
  return data
}

export const adminCreateBlog = async (formData) => {
  const { data } = await api.post('/api/admin/blogs', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data
}

export const adminUpdateBlog = async (id, formData) => {
  const { data } = await api.put(`/api/admin/blogs/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data
}

export const adminDeleteBlog = async (id) => {
  const { data } = await api.delete(`/api/admin/blogs/${id}`)
  return data
}

export const adminToggleBlogPublish = async (id, isPublished) => {
  const { data } = await api.patch(`/api/admin/blogs/${id}/publish`, { isPublished })
  return data
}

// Media
export const adminGetMedia = async (params = {}) => {
  const { data } = await api.get('/api/admin/media', { params })
  return data
}

export const adminUploadMedia = async (formData) => {
  const { data } = await api.post('/api/admin/media/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data
}

export const adminDeleteMedia = async (id) => {
  const { data } = await api.delete(`/api/admin/media/${id}`)
  return data
}

// Settings
export const adminGetSettings = async () => {
  const { data } = await api.get('/api/admin/settings')
  return data
}

export const adminUpdateSettings = async (settings) => {
  const { data } = await api.put('/api/admin/settings', settings)
  return data
}

export const adminUpdateSettingsWithFiles = async (formData) => {
  const { data } = await api.put('/api/admin/settings', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data
}
