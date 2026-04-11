import api from './axios'

export const placeOrder = async (orderData) => {
  const { data } = await api.post('/orders', orderData)
  return data.data
}

export const createRazorpayOrder = async (amount) => {
  const { data } = await api.post('/orders/razorpay/create', { amount })
  return data.data
}

export const verifyRazorpayPayment = async (paymentData) => {
  const { data } = await api.post('/orders/razorpay/verify', paymentData)
  return data.data
}

export const trackOrder = async (orderNumber) => {
  const { data } = await api.get(`/orders/track/${orderNumber}`)
  return data.data
}

export const sendOtp = async (phone) => {
  const { data } = await api.post('/auth/send-otp', { phone })
  return data.data
}

export const requestOTP = sendOtp

export const getMyOrders = async (phone, otp) => {
  const { data } = await api.get('/orders/my-orders', { params: { phone, otp } })
  return data.data
}
