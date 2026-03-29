import React from 'react'
import { Helmet } from 'react-helmet-async'

export default function SEOHead({
  title,
  description,
  image,
  url,
  type = 'website',
  keywords,
}) {
  const siteName = 'MB Pure'
  const defaultDescription = 'Premium FMCG, Spices, Dry Fruits & Whole Spices. 100% Pure & Natural. Farm to Table.'
  const defaultImage = '/og-image.jpg'

  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} - Pure Flavors, Pure Life`
  const metaDescription = description || defaultDescription
  const metaImage = image || defaultImage
  const canonicalUrl = url ? `https://mbpure.com${url}` : 'https://mbpure.com'

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      {keywords && <meta name="keywords" content={keywords} />}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={metaImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={siteName} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={metaImage} />

      {/* Canonical */}
      <link rel="canonical" href={canonicalUrl} />
    </Helmet>
  )
}
