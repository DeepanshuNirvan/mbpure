import { useQuery } from '@tanstack/react-query'
import { getPublicSettings } from '../api/settings'

const defaultSettings = {
  siteName: 'MB Pure',
  tagline: 'Pure Flavors, Pure Life',
  logo: '',
  address: '',
  phone: '',
  email: '',
  socialLinks: {
    instagram: '',
    facebook: '',
    twitter: '',
    youtube: '',
  },
  payment: {
    razorpay: true,
    cod: true,
  },
  seo: {
    metaTitle: 'MB Pure - Pure Flavors, Pure Life',
    metaDescription: 'Premium FMCG, Spices, Dry Fruits & Whole Spices. 100% Pure & Natural.',
  },
}

export const useSettings = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['settings', 'public'],
    queryFn: getPublicSettings,
    staleTime: 1000 * 60 * 30, // 30 minutes
    retry: false,
  })

  return {
    settings: data?.settings || defaultSettings,
    isLoading,
    error,
  }
}
