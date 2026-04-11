import { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getPublicSettings } from '../api/settings'

export const FONT_PAIRS = {
  'cormorant-dmsans': {
    heading: 'Cormorant Garamond',
    body: 'DM Sans',
    label: 'Cormorant + DM Sans',
    preview: 'Elegant & Modern',
    url: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap',
  },
  'playfair-inter': {
    heading: 'Playfair Display',
    body: 'Inter',
    label: 'Playfair + Inter',
    preview: 'Classic & Clean',
    url: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap',
  },
  'bodoni-jost': {
    heading: 'Bodoni Moda',
    body: 'Jost',
    label: 'Bodoni + Jost',
    preview: 'Luxury & Refined',
    url: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,600;0,6..96,700;1,6..96,400&family=Jost:wght@300;400;500;600;700&display=swap',
  },
  'cinzel-raleway': {
    heading: 'Cinzel',
    body: 'Raleway',
    label: 'Cinzel + Raleway',
    preview: 'Regal & Premium',
    url: 'https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Raleway:wght@300;400;500;600;700&display=swap',
  },
  'libre-sourcesans': {
    heading: 'Libre Baskerville',
    body: 'Source Sans 3',
    label: 'Libre Baskerville + Source Sans',
    preview: 'Traditional & Trustworthy',
    url: 'https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Source+Sans+3:wght@300;400;500;600;700&display=swap',
  },
}

export function useFontLoader() {
  const { data: settings } = useQuery({
    queryKey: ['public-settings'],
    queryFn: getPublicSettings,
    staleTime: 1000 * 60 * 5,
  })

  useEffect(() => {
    if (!settings) return

    const pairKey = settings.fontPair || 'cormorant-dmsans'
    const pair    = FONT_PAIRS[pairKey] || FONT_PAIRS['cormorant-dmsans']

    const headingFont = settings.headingFont || pair.heading
    const bodyFont    = settings.bodyFont    || pair.body
    const importUrl   = settings.fontImportUrl || pair.url

    // Remove existing dynamic font link
    const existing = document.getElementById('dynamic-font')
    if (existing) existing.remove()

    // Inject new Google Fonts link
    const link = document.createElement('link')
    link.id   = 'dynamic-font'
    link.rel  = 'stylesheet'
    link.href = importUrl
    document.head.appendChild(link)

    // Apply font CSS variables
    document.documentElement.style.setProperty('--font-heading', `'${headingFont}', Georgia, serif`)
    document.documentElement.style.setProperty('--font-body', `'${bodyFont}', system-ui, sans-serif`)

    // Apply brand colors from settings if set by admin
    if (settings.primaryColor) {
      document.documentElement.style.setProperty('--color-primary-admin', settings.primaryColor)
    }
    if (settings.accentColor) {
      document.documentElement.style.setProperty('--color-accent-admin', settings.accentColor)
    }
  }, [settings])

  return { fontPairs: FONT_PAIRS }
}
