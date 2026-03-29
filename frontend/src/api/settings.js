import api from './axios'

export const getPublicSettings = async () => {
  const { data } = await api.get('/api/settings/public')
  return data
}
