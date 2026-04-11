import { useCartStore } from '../store/cartStore'
import toast from 'react-hot-toast'

export const useCart = () => {
  const {
    items,
    count,
    subtotal,
    isOpen,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    setCartOpen,
    getItemQuantity,
    isInCart,
  } = useCartStore()

  const handleAddItem = (product, quantity = 1) => {
    addItem(product, quantity)
    toast.success(`${product.name} added to cart!`)
  }

  const handleRemoveItem = (product) => {
    removeItem(product.id || product._id || product)
    toast.success('Item removed from cart')
  }

  const handleUpdateQuantity = (productId, quantity) => {
    updateQuantity(productId, quantity)
  }

  const handleClearCart = () => {
    clearCart()
    toast.success('Cart cleared')
  }

  // Calculate shipping
  const shippingThreshold = 499
  const shippingCost = subtotal >= shippingThreshold ? 0 : 49
  const total = subtotal + shippingCost

  return {
    items,
    count,
    subtotal,
    total,
    shippingCost,
    shippingThreshold,
    freeShippingRemaining: Math.max(0, shippingThreshold - subtotal),
    isOpen,
    addItem: handleAddItem,
    removeItem: handleRemoveItem,
    updateQuantity: handleUpdateQuantity,
    clearCart: handleClearCart,
    setCartOpen,
    getItemQuantity,
    isInCart,
  }
}
