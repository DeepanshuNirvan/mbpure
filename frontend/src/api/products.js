import api from './axios'

export const getProducts = async (params = {}) => {
  const { data } = await api.get('/products', { params })
  // Return full response so callers can access data (products array) and pagination
  return data
}

export const getProduct = async (slug) => {
  const { data } = await api.get(`/products/${slug}`)
  return data.data
}

export const getFeaturedProducts = async () => {
  const { data } = await api.get('/products', { params: { isFeatured: true, limit: 8 } })
  return data.data
}

export const getBestsellers = async () => {
  const { data } = await api.get('/products', { params: { isBestSeller: true, limit: 8 } })
  return data.data
}

export const getNewArrivals = async () => {
  const { data } = await api.get('/products', { params: { isNew: true, limit: 8 } })
  return data.data
}

export const getRelatedProducts = async (categoryId, excludeId, limit = 4) => {
  const { data } = await api.get('/products', { params: { categoryId, exclude: excludeId, limit } })
  return data.data
}

export const addProductReview = async (productId, review) => {
  const { data } = await api.post(`/products/${productId}/reviews`, review)
  return data.data
}

export const getProductReviews = async (productId) => {
  const { data } = await api.get(`/products/${productId}/reviews`)
  return data.data
}
