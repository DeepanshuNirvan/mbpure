import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const calculateTotals = (items) => {
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  return { count, subtotal }
}

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      count: 0,
      subtotal: 0,
      isOpen: false,

      addItem: (product, quantity = 1) => {
        const { items } = get()
        const productId = product.id || product._id
        const existingIndex = items.findIndex(i => i.id === productId)

        let newItems
        if (existingIndex >= 0) {
          newItems = items.map((item, idx) =>
            idx === existingIndex
              ? { ...item, quantity: Math.min(item.quantity + quantity, item.stock || 99) }
              : item
          )
        } else {
          newItems = [...items, {
            id: productId,
            name: product.name,
            slug: product.slug,
            price: product.price,
            comparePrice: product.comparePrice,
            image: product.images?.[0]?.url || product.image || '',
            stock: product.stock || 99,
            unit: product.unit || '',
            quantity,
          }]
        }

        const { count, subtotal } = calculateTotals(newItems)
        set({ items: newItems, count, subtotal })
      },

      removeItem: (productId) => {
        const newItems = get().items.filter(item => item.id !== productId)
        const { count, subtotal } = calculateTotals(newItems)
        set({ items: newItems, count, subtotal })
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId)
          return
        }
        const newItems = get().items.map(item =>
          item.id === productId
            ? { ...item, quantity: Math.min(quantity, item.stock || 99) }
            : item
        )
        const { count, subtotal } = calculateTotals(newItems)
        set({ items: newItems, count, subtotal })
      },

      clearCart: () => {
        set({ items: [], count: 0, subtotal: 0 })
      },

      setCartOpen: (isOpen) => set({ isOpen }),

      getItemQuantity: (productId) => {
        const item = get().items.find(i => i.id === productId)
        return item ? item.quantity : 0
      },

      isInCart: (productId) => {
        return get().items.some(i => i.id === productId)
      },

      loadCart: (items) => {
        const { count, subtotal } = calculateTotals(items)
        set({ items, count, subtotal })
      },
    }),
    {
      name: 'mbpure-cart',
      version: 2,
    }
  )
)
