import api from './axios'

export const getCategories = async () => {
  const { data } = await api.get('/api/categories')
  return data
}

export const getCategory = async (slug) => {
  const { data } = await api.get(`/api/categories/${slug}`)
  return data
}
