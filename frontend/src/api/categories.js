import api from './axios'

export const getCategories = async () => {
  const { data } = await api.get('/categories')
  return data.data
}

export const getCategory = async (slug) => {
  const { data } = await api.get(`/categories/${slug}`)
  return data.data
}
