import { useCallback } from 'react'
import { createRazorpayOrder, verifyRazorpayPayment } from '../api/orders'
import toast from 'react-hot-toast'

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true)
      return
    }
    const script = document.createElement('script')
    script.src = 'https://checkout.razorpay.com/v1/checkout.js'
    script.onload = () => resolve(true)
    script.onerror = () => resolve(false)
    document.body.appendChild(script)
  })
}

export const useRazorpay = () => {
  const initiatePayment = useCallback(async ({ amount, orderData, onSuccess, onFailure }) => {
    const loaded = await loadRazorpayScript()
    if (!loaded) {
      toast.error('Payment gateway failed to load. Please try again.')
      return
    }

    try {
      const { order } = await createRazorpayOrder(amount)

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency || 'INR',
        name: 'MB Pure',
        description: 'Premium Spices & FMCG',
        order_id: order.id,
        handler: async (response) => {
          try {
            const verification = await verifyRazorpayPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderData,
            })
            onSuccess?.(verification)
          } catch (err) {
            toast.error('Payment verification failed')
            onFailure?.(err)
          }
        },
        prefill: {
          name: orderData?.customer?.name || '',
          email: orderData?.customer?.email || '',
          contact: orderData?.customer?.phone || '',
        },
        theme: {
          color: '#D4AF37',
        },
        modal: {
          ondismiss: () => {
            toast('Payment cancelled', { icon: 'ℹ️' })
          }
        }
      }

      const rzp = new window.Razorpay(options)
      rzp.open()
    } catch (error) {
      toast.error('Failed to initiate payment')
      onFailure?.(error)
    }
  }, [])

  return { initiatePayment }
}
