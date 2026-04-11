import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      count: 0,

      addItem: (product) => {
        const { items } = get()
        const productId = product.id || product._id || product.productId
        if (items.some(i => i.id === productId)) return

        const newItems = [...items, {
          id: productId,
          name: product.name,
          slug: product.slug,
          price: product.price,
          comparePrice: product.comparePrice,
          image: product.images?.[0]?.url || product.image || '',
          category: product.category,
        }]
        set({ items: newItems, count: newItems.length })
      },

      removeItem: (productId) => {
        const newItems = get().items.filter(i => i.id !== productId)
        set({ items: newItems, count: newItems.length })
      },

      toggleItem: (product) => {
        const { items } = get()
        const productId = product.id || product._id
        if (items.some(i => i.id === productId)) {
          get().removeItem(productId)
          return false
        } else {
          get().addItem(product)
          return true
        }
      },

      isInWishlist: (productId) => {
        return get().items.some(i => i.id === productId)
      },

      clearWishlist: () => {
        set({ items: [], count: 0 })
      },
    }),
    {
      name: 'mbpure-wishlist',
      version: 2,
    }
  )
)
