'use strict';

const { v4: uuidv4 } = require('uuid');

const DEFAULT_SETTINGS = [
  { key: 'siteName', value: 'MB Pure', type: 'string', description: 'Website name', group: 'general' },
  { key: 'siteTagline', value: 'Pure & Natural FMCG Products', type: 'string', description: 'Website tagline', group: 'general' },
  { key: 'logo', value: '', type: 'string', description: 'Logo URL', group: 'general' },
  { key: 'favicon', value: '', type: 'string', description: 'Favicon URL', group: 'general' },
  { key: 'currency', value: 'INR', type: 'string', description: 'Currency code', group: 'general' },
  { key: 'currencySymbol', value: 'Rs.', type: 'string', description: 'Currency symbol', group: 'general' },
  { key: 'freeShippingThreshold', value: '500', type: 'number', description: 'Min order for free shipping', group: 'general' },
  { key: 'shippingCost', value: '60', type: 'number', description: 'Standard shipping cost', group: 'general' },
  { key: 'primaryColor', value: '#2d6a4f', type: 'string', description: 'Primary brand color', group: 'theme' },
  { key: 'accentColor', value: '#40916c', type: 'string', description: 'Accent brand color', group: 'theme' },
  { key: 'bgTheme', value: 'light', type: 'string', description: 'Background theme', group: 'theme' },
  { key: 'bannerImages', value: '[]', type: 'json', description: 'Hero banner images', group: 'theme' },
  { key: 'address', value: 'India', type: 'string', description: 'Business address', group: 'contact' },
  { key: 'phone', value: '', type: 'string', description: 'Contact phone', group: 'contact' },
  { key: 'whatsapp', value: '', type: 'string', description: 'WhatsApp number', group: 'contact' },
  { key: 'email', value: '', type: 'string', description: 'Contact email', group: 'contact' },
  { key: 'mapEmbedUrl', value: '', type: 'string', description: 'Google Maps embed URL', group: 'contact' },
  {
    key: 'socialLinks',
    value: JSON.stringify({ facebook: '', instagram: '', twitter: '', youtube: '', linkedin: '' }),
    type: 'json',
    description: 'Social media links',
    group: 'social'
  },
  { key: 'metaTitle', value: 'MB Pure - Pure & Natural FMCG Products', type: 'string', description: 'Default meta title', group: 'seo' },
  { key: 'metaDescription', value: 'Shop pure and natural spices, dry fruits, and FMCG products at MB Pure.', type: 'string', description: 'Default meta description', group: 'seo' },
  { key: 'googleAnalyticsId', value: '', type: 'string', description: 'Google Analytics ID', group: 'seo' },
  { key: 'razorpayEnabled', value: 'true', type: 'boolean', description: 'Enable Razorpay', group: 'payment' },
  { key: 'codEnabled', value: 'true', type: 'boolean', description: 'Enable Cash on Delivery', group: 'payment' },
  { key: 'razorpayKeyId', value: '', type: 'string', description: 'Razorpay public key', group: 'payment' },

  // Typography / Fonts
  { key: 'headingFont', value: 'Cormorant Garamond', type: 'string', description: 'Heading font name', group: 'typography' },
  { key: 'bodyFont', value: 'DM Sans', type: 'string', description: 'Body font name', group: 'typography' },
  { key: 'fontPair', value: 'cormorant-dmsans', type: 'string', description: 'Font pair key', group: 'typography' },
  { key: 'fontImportUrl', value: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap', type: 'string', description: 'Google Fonts import URL', group: 'typography' },

  // Badge & Label management
  { key: 'productBadges', value: JSON.stringify([
    { key: 'hotOffer',    label: "Hot Offer",     color: '#fff', bg: '#e63946', enabled: true  },
    { key: 'todaysPick', label: "Today's Pick",   color: '#fff', bg: '#6a0572', enabled: true  },
    { key: 'organic',    label: "Organic",        color: '#fff', bg: '#2d6a4f', enabled: true  },
    { key: 'sale',       label: "Sale",           color: '#fff', bg: '#e07a5f', enabled: true  },
    { key: 'premium',    label: "Premium",        color: '#1a1a1a', bg: '#D4AF37', enabled: true },
    { key: 'limitedEd',  label: "Limited Edition",color: '#fff', bg: '#1d3557', enabled: false }
  ]), type: 'json', description: 'Custom product badge options', group: 'badges' },

  { key: 'blogBadges', value: JSON.stringify([
    { key: 'featured',  label: 'Featured',   color: '#fff', bg: '#D4AF37', enabled: true  },
    { key: 'trending',  label: 'Trending',   color: '#fff', bg: '#e63946', enabled: true  },
    { key: 'mustRead',  label: 'Must Read',  color: '#fff', bg: '#2d6a4f', enabled: true  },
    { key: 'exclusive', label: 'Exclusive',  color: '#fff', bg: '#6a0572', enabled: false }
  ]), type: 'json', description: 'Blog overlay badge options', group: 'badges' },

  // Homepage content control
  { key: 'heroTagline',            value: 'Pure Flavors, Pure Life',                  type: 'string', description: 'Hero main headline',             group: 'general' },
  { key: 'heroSubtitle',           value: 'Premium spices, dry fruits & FMCG goods — straight from the source', type: 'string', description: 'Hero subtitle', group: 'general' },
  { key: 'homepageSectionTitle1',  value: 'Our Bestsellers',                          type: 'string', description: 'Featured products section title',  group: 'general' },
  { key: 'homepageSectionTitle2',  value: 'Explore Our Range',                        type: 'string', description: 'Categories section title',         group: 'general' },
  { key: 'homepageSectionTitle3',  value: 'Latest from the Blog',                     type: 'string', description: 'Blog preview section title',       group: 'general' },
  { key: 'managementTeam',         value: '[]',                                        type: 'json',   description: 'About page management team members', group: 'general' }
];

module.exports = {
  up: async (queryInterface) => {
    const now = new Date();

    for (const setting of DEFAULT_SETTINGS) {
      const existing = await queryInterface.rawSelect(
        'settings',
        { where: { key: setting.key } },
        ['id']
      );

      if (!existing) {
        await queryInterface.bulkInsert('settings', [{
          id: uuidv4(),
          ...setting,
          createdAt: now,
          updatedAt: now
        }]);
      }
    }

    console.log('Default settings seeded');
  },

  down: async (queryInterface) => {
    const keys = DEFAULT_SETTINGS.map((s) => s.key);
    await queryInterface.bulkDelete('settings', { key: keys });
  }
};
