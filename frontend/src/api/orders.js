import api from './axios'

export const placeOrder = async (orderData) => {
  const { data } = await api.post('/api/orders', orderData)
  return data
}

export const createRazorpayOrder = async (amount) => {
  const { data } = await api.post('/api/orders/razorpay/create', { amount })
  return data
}

export const verifyRazorpayPayment = async (paymentData) => {
  const { data } = await api.post('/api/orders/razorpay/verify', paymentData)
  return data
}

export const trackOrder = async (orderNumber) => {
  const { data } = await api.get(`/api/orders/track/${orderNumber}`)
  return data
}

export const getMyOrders = async (phone, otp) => {
  const { data } = await api.post('/api/orders/my-orders', { phone, otp })
  return data
}

export const requestOTP = async (phone) => {
  const { data } = await api.post('/api/orders/request-otp', { phone })
  return data
}
