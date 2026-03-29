import api from './axios'

export const getPublicSettings = async () => {
  const { data } = await api.get('/settings/public')
  // Return as key-value object for easy access
  if (data?.data?.settings) {
    return data.data.settings
  }
  return data?.data || {}
}
