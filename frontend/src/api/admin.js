import api from './axios'

// ── Auth ──
export const adminLogin = async (credentials) => {
  const { data } = await api.post('/auth/login', credentials)
  return data.data   // { token, admin }
}

export const getAdminProfile = async () => {
  const { data } = await api.get('/auth/me')
  return data.data
}

// ── Dashboard ──
export const getDashboardStats = async () => {
  const { data } = await api.get('/admin/dashboard')
  return data.data
}

export const getRevenueChart = async (period = '7d') => {
  const { data } = await api.get(`/admin/dashboard/revenue?period=${period}`)
  return data.data
}

// ── Products ──
export const adminGetProducts = async (params = {}) => {
  const { data } = await api.get('/admin/products', { params })
  return data
}

export const adminGetProductById = async (id) => {
  const { data } = await api.get(`/products/by-id/${id}`)
  return data.data
}

// Alias used by ProductForm
export const adminGetProduct = adminGetProductById

export const adminCreateProduct = async (formData) => {
  const { data } = await api.post('/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data.data
}

export const adminUpdateProduct = async (id, formData) => {
  const { data } = await api.put(`/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data.data
}

export const adminDeleteProduct = async (id) => {
  const { data } = await api.delete(`/products/${id}`)
  return data.data
}

export const adminToggleProductField = async (id, field, value) => {
  const { data } = await api.patch(`/products/${id}/toggle`, { field, value })
  return data.data
}

export const adminUpdateProductStock = async (id, stock) => {
  const { data } = await api.patch(`/products/${id}/stock`, { stock })
  return data.data
}

export const adminUploadProductImages = async (id, formData) => {
  const { data } = await api.post(`/products/${id}/images`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data.data
}

export const adminRemoveProductImage = async (id, imageIndex) => {
  const { data } = await api.delete(`/products/${id}/images/${imageIndex}`)
  return data.data
}

// ── Categories ──
export const adminGetCategories = async () => {
  const { data } = await api.get('/categories')
  return data.data
}

export const adminCreateCategory = async (formData) => {
  const { data } = await api.post('/categories', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data.data
}

export const adminUpdateCategory = async (id, formData) => {
  const { data } = await api.put(`/categories/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data.data
}

export const adminDeleteCategory = async (id) => {
  const { data } = await api.delete(`/categories/${id}`)
  return data.data
}

// ── Orders ──
export const adminGetOrders = async (params = {}) => {
  const { data } = await api.get('/admin/orders', { params })
  return data
}

export const adminGetOrder = async (id) => {
  const { data } = await api.get(`/orders/${id}`)
  return data.data
}

export const adminUpdateOrderStatus = async (id, status) => {
  const { data } = await api.patch(`/orders/${id}/status`, { status })
  return data.data
}

export const adminExportOrders = async (params = {}) => {
  return api.get('/admin/orders/export', { params, responseType: 'blob' })
}

export const adminGetOrderAnalytics = async () => {
  const { data } = await api.get('/orders/analytics/summary')
  return data.data
}

// ── Blogs ──
export const adminGetBlogs = async (params = {}) => {
  const { data } = await api.get('/blogs', { params: { ...params, adminView: true } })
  return data
}

export const adminGetBlogById = async (id) => {
  const { data } = await api.get(`/blogs/by-id/${id}`)
  return data.data
}

export const adminGetBlog = adminGetBlogById

export const adminCreateBlog = async (blogData) => {
  const { data } = await api.post('/blogs', blogData)
  return data.data
}

export const adminUpdateBlog = async (id, blogData) => {
  const { data } = await api.put(`/blogs/${id}`, blogData)
  return data.data
}

export const adminDeleteBlog = async (id) => {
  const { data } = await api.delete(`/blogs/${id}`)
  return data.data
}

export const adminToggleBlogPublish = async (id, isPublished) => {
  const { data } = await api.patch(`/blogs/${id}/publish`, { isPublished })
  return data.data
}

// ── Media ──
export const adminGetMedia = async (params = {}) => {
  const { data } = await api.get('/media', { params })
  return data
}

export const adminUploadMedia = async (formData, onUploadProgress) => {
  const { data } = await api.post('/media/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress,
  })
  return data.data
}

export const adminDeleteMedia = async (id) => {
  const { data } = await api.delete(`/media/${id}`)
  return data.data
}

// ── Settings ──
export const adminGetSettings = async () => {
  const { data } = await api.get('/settings')
  // Backend returns { settings: { key: { value, type, group, description } } }
  // Flatten to { settings: { key: parsedValue } } for easy form binding
  const raw = data.data?.settings || {}
  const flat = {}
  Object.entries(raw).forEach(([k, v]) => { flat[k] = v?.value ?? v })
  return { settings: flat }
}

export const adminUpdateSettings = async (settings) => {
  const { data } = await api.put('/settings/bulk', settings)
  return data.data
}

export const adminUpdateSettingsWithFiles = async (formData) => {
  const { data } = await api.put('/settings/bulk', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return data.data
}

export const adminUpdateSingleSetting = async (key, value) => {
  const { data } = await api.put(`/settings/${key}`, { value })
  return data.data
}

export const adminInitializeSettings = async () => {
  const { data } = await api.post('/settings/initialize')
  return data.data
}

// ── Customers ──
export const adminGetCustomers = async (params = {}) => {
  const { data } = await api.get('/admin/customers', { params })
  return data
}
