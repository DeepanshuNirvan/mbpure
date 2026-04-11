import { useQuery } from '@tanstack/react-query'
import {
  getProducts,
  getProduct,
  getFeaturedProducts,
  getBestsellers,
  getNewArrivals,
  getRelatedProducts,
} from '../api/products'

export const useProducts = (params = {}) => {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => getProducts(params),
    placeholderData: (prev) => prev,
  })
}

export const useProduct = (slug) => {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: () => getProduct(slug),
    enabled: !!slug,
  })
}

export const useFeaturedProducts = () => {
  return useQuery({
    queryKey: ['products', 'featured'],
    queryFn: getFeaturedProducts,
  })
}

export const useBestsellers = () => {
  return useQuery({
    queryKey: ['products', 'bestsellers'],
    queryFn: getBestsellers,
  })
}

export const useNewArrivals = () => {
  return useQuery({
    queryKey: ['products', 'new-arrivals'],
    queryFn: getNewArrivals,
  })
}

export const useRelatedProducts = (productId, category) => {
  return useQuery({
    queryKey: ['products', 'related', productId],
    queryFn: () => getRelatedProducts(category, productId, 4),
    enabled: !!productId && !!category,
  })
}
