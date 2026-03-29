const { Setting } = require('../../models');

const DEFAULT_SETTINGS = [
  // General
  { key: 'siteName', value: 'MB Pure', type: 'string', description: 'Website name', group: 'general' },
  { key: 'siteTagline', value: 'Pure & Natural FMCG Products', type: 'string', description: 'Website tagline', group: 'general' },
  { key: 'logo', value: '', type: 'string', description: 'Logo URL', group: 'general' },
  { key: 'favicon', value: '', type: 'string', description: 'Favicon URL', group: 'general' },
  { key: 'currency', value: 'INR', type: 'string', description: 'Currency code', group: 'general' },
  { key: 'currencySymbol', value: 'Rs.', type: 'string', description: 'Currency symbol', group: 'general' },
  { key: 'freeShippingThreshold', value: '500', type: 'number', description: 'Min order amount for free shipping (INR)', group: 'general' },
  { key: 'shippingCost', value: '60', type: 'number', description: 'Standard shipping cost (INR)', group: 'general' },

  // Theme
  { key: 'primaryColor', value: '#2d6a4f', type: 'string', description: 'Primary brand color', group: 'theme' },
  { key: 'accentColor', value: '#40916c', type: 'string', description: 'Accent brand color', group: 'theme' },
  { key: 'bgTheme', value: 'light', type: 'string', description: 'Background theme (light/dark)', group: 'theme' },
  { key: 'bannerImages', value: '[]', type: 'json', description: 'Hero banner image URLs', group: 'theme' },

  // Contact
  { key: 'address', value: '', type: 'string', description: 'Business address', group: 'contact' },
  { key: 'phone', value: '', type: 'string', description: 'Contact phone number', group: 'contact' },
  { key: 'whatsapp', value: '', type: 'string', description: 'WhatsApp number', group: 'contact' },
  { key: 'email', value: '', type: 'string', description: 'Contact email', group: 'contact' },
  { key: 'mapEmbedUrl', value: '', type: 'string', description: 'Google Maps embed URL', group: 'contact' },

  // Social
  {
    key: 'socialLinks',
    value: JSON.stringify({ facebook: '', instagram: '', twitter: '', youtube: '', linkedin: '' }),
    type: 'json',
    description: 'Social media links',
    group: 'social'
  },

  // SEO
  { key: 'metaTitle', value: 'MB Pure - Pure & Natural FMCG Products', type: 'string', description: 'Default meta title', group: 'seo' },
  { key: 'metaDescription', value: 'Shop pure and natural spices, dry fruits, and FMCG products at MB Pure.', type: 'string', description: 'Default meta description', group: 'seo' },
  { key: 'googleAnalyticsId', value: '', type: 'string', description: 'Google Analytics tracking ID', group: 'seo' },

  // Payment
  { key: 'razorpayEnabled', value: 'true', type: 'boolean', description: 'Enable Razorpay payment gateway', group: 'payment' },
  { key: 'codEnabled', value: 'true', type: 'boolean', description: 'Enable Cash on Delivery', group: 'payment' },
  { key: 'razorpayKeyId', value: '', type: 'string', description: 'Razorpay Key ID (public)', group: 'payment' }
];

const parseSettingValue = (setting) => {
  if (!setting) return null;

  try {
    if (setting.type === 'json') return JSON.parse(setting.value);
    if (setting.type === 'boolean') return setting.value === 'true';
    if (setting.type === 'number') return parseFloat(setting.value);
    return setting.value;
  } catch {
    return setting.value;
  }
};

const getSettings = async ({ group } = {}) => {
  const where = {};
  if (group) where.group = group;

  const settings = await Setting.findAll({ where, order: [['group', 'ASC'], ['key', 'ASC']] });

  const result = {};
  settings.forEach((s) => {
    result[s.key] = {
      value: parseSettingValue(s),
      type: s.type,
      group: s.group,
      description: s.description
    };
  });

  return result;
};

const getPublicSettings = async () => {
  // Public-safe settings (exclude sensitive ones)
  const excludeKeys = ['razorpayKeyId', 'googleAnalyticsId'];
  const settings = await Setting.findAll({
    where: { group: ['general', 'theme', 'contact', 'social', 'seo', 'payment'] },
    order: [['key', 'ASC']]
  });

  const result = {};
  settings.forEach((s) => {
    if (!excludeKeys.includes(s.key)) {
      result[s.key] = parseSettingValue(s);
    }
  });

  // Include razorpay public key
  const razorpayKey = settings.find((s) => s.key === 'razorpayKeyId');
  if (razorpayKey && razorpayKey.value) {
    result.razorpayKeyId = razorpayKey.value;
  }

  return result;
};

const updateSetting = async (key, { value, type, description }) => {
  const [setting, created] = await Setting.findOrCreate({
    where: { key },
    defaults: { key, value: String(value), type: type || 'string', description: description || null }
  });

  if (!created) {
    await setting.update({
      value: String(value),
      ...(type && { type }),
      ...(description && { description })
    });
    await setting.reload();
  }

  return { key, value: parseSettingValue(setting), type: setting.type, created };
};

const bulkUpdateSettings = async (settingsObj) => {
  const results = [];

  for (const [key, valueOrObj] of Object.entries(settingsObj)) {
    let value, type;

    if (typeof valueOrObj === 'object' && valueOrObj !== null && 'value' in valueOrObj) {
      value = valueOrObj.value;
      type = valueOrObj.type;
    } else {
      value = valueOrObj;
    }

    const stringValue = typeof value === 'object' ? JSON.stringify(value) : String(value);

    const [setting, created] = await Setting.findOrCreate({
      where: { key },
      defaults: { key, value: stringValue, type: type || 'string' }
    });

    if (!created) {
      await setting.update({ value: stringValue, ...(type && { type }) });
    }

    results.push({ key, updated: true });
  }

  return results;
};

const initializeSettings = async () => {
  const results = [];

  for (const settingDef of DEFAULT_SETTINGS) {
    const [setting, created] = await Setting.findOrCreate({
      where: { key: settingDef.key },
      defaults: settingDef
    });

    results.push({ key: settingDef.key, created });
  }

  return results;
};

module.exports = {
  getSettings,
  getPublicSettings,
  updateSetting,
  bulkUpdateSettings,
  initializeSettings
};
