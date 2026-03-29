import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      count: 0,

      addItem: (product) => {
        const { items } = get()
        if (items.some(i => i._id === product._id)) return

        const newItems = [...items, {
          _id: product._id,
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
        const newItems = get().items.filter(i => i._id !== productId)
        set({ items: newItems, count: newItems.length })
      },

      toggleItem: (product) => {
        const { items } = get()
        if (items.some(i => i._id === product._id)) {
          get().removeItem(product._id)
          return false
        } else {
          get().addItem(product)
          return true
        }
      },

      isInWishlist: (productId) => {
        return get().items.some(i => i._id === productId)
      },

      clearWishlist: () => {
        set({ items: [], count: 0 })
      },
    }),
    {
      name: 'mbpure-wishlist',
      version: 1,
    }
  )
)
