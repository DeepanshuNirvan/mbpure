const slugifyLib = require('slugify');

/**
 * Generate a URL-friendly slug from a string
 */
const createSlug = (text) => {
  return slugifyLib(text, {
    lower: true,
    strict: true,
    trim: true,
    replacement: '-'
  });
};

/**
 * Generate a unique slug by checking for duplicates
 * @param {string} text - Source text
 * @param {Object} Model - Sequelize model to check uniqueness against
 * @param {string} [excludeId] - Exclude this ID from duplicate check (for updates)
 * @param {string} [field='slug'] - Slug field name in model
 */
const generateUniqueSlug = async (text, Model, excludeId = null, field = 'slug') => {
  const baseSlug = createSlug(text);
  let slug = baseSlug;
  let counter = 1;

  while (true) {
    const whereClause = { [field]: slug };
    const existing = await Model.findOne({ where: whereClause });

    if (!existing || (excludeId && existing.id === excludeId)) {
      break;
    }

    slug = `${baseSlug}-${counter}`;
    counter++;

    // Safety limit
    if (counter > 100) {
      slug = `${baseSlug}-${Date.now()}`;
      break;
    }
  }

  return slug;
};

module.exports = { createSlug, generateUniqueSlug };
