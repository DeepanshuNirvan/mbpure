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
  { key: 'razorpayKeyId', value: '', type: 'string', description: 'Razorpay public key', group: 'payment' }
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
