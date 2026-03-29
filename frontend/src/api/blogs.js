import api from './axios'

export const getBlogs = async (params = {}) => {
  const { data } = await api.get('/api/blogs', { params })
  return data
}

export const getBlog = async (slug) => {
  const { data } = await api.get(`/api/blogs/${slug}`)
  return data
}
