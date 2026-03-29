import api from './axios'

export const getBlogs = async (params = {}) => {
  const { data } = await api.get('/blogs', { params })
  return data.data
}

export const getBlog = async (slug) => {
  const { data } = await api.get(`/blogs/${slug}`)
  return data.data
}
