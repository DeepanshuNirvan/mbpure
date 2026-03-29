import api from './axios'

export const getProducts = async (params = {}) => {
  const { data } = await api.get('/api/products', { params })
  return data
}

export const getProduct = async (slug) => {
  const { data } = await api.get(`/api/products/${slug}`)
  return data
}

export const getFeaturedProducts = async () => {
  const { data } = await api.get('/api/products', { params: { featured: true, limit: 8 } })
  return data
}

export const getBestsellers = async () => {
  const { data } = await api.get('/api/products', { params: { bestseller: true, limit: 8 } })
  return data
}

export const getNewArrivals = async () => {
  const { data } = await api.get('/api/products', { params: { isNew: true, limit: 8 } })
  return data
}

export const getRelatedProducts = async (productId, category) => {
  const { data } = await api.get('/api/products', { params: { category, limit: 4, exclude: productId } })
  return data
}
