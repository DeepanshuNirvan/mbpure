const { Category, Product } = require('../../models');
const { generateUniqueSlug } = require('../../utils/slugify');

const getCategories = async ({ includeInactive = false } = {}) => {
  const where = includeInactive ? {} : { isActive: true };

  return Category.findAll({
    where,
    order: [['displayOrder', 'ASC'], ['name', 'ASC']],
    attributes: [
      'id', 'name', 'slug', 'description', 'imageUrl',
      'isActive', 'displayOrder', 'metaTitle', 'metaDescription',
      'createdAt', 'updatedAt'
    ]
  });
};

const getCategoryBySlug = async (slug, { page = 1, limit = 12 } = {}) => {
  const category = await Category.findOne({ where: { slug, isActive: true } });

  if (!category) {
    throw Object.assign(new Error('Category not found'), { status: 404 });
  }

  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
  const offset = (pageNum - 1) * limitNum;

  const { count, rows: products } = await Product.findAndCountAll({
    where: { categoryId: category.id, isActive: true },
    order: [['createdAt', 'DESC']],
    limit: limitNum,
    offset
  });

  return {
    category,
    products,
    pagination: {
      total: count,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(count / limitNum),
      hasNext: pageNum < Math.ceil(count / limitNum),
      hasPrev: pageNum > 1
    }
  };
};

const getCategoryById = async (id) => {
  const category = await Category.findByPk(id);
  if (!category) {
    throw Object.assign(new Error('Category not found'), { status: 404 });
  }
  return category;
};

const createCategory = async (data) => {
  const slug = await generateUniqueSlug(data.name, Category);

  const category = await Category.create({
    name: data.name,
    slug,
    description: data.description || null,
    imageUrl: data.imageUrl || null,
    isActive: data.isActive !== undefined ? data.isActive : true,
    displayOrder: data.displayOrder || 0,
    metaTitle: data.metaTitle || null,
    metaDescription: data.metaDescription || null
  });

  return category;
};

const updateCategory = async (id, data) => {
  const category = await Category.findByPk(id);
  if (!category) {
    throw Object.assign(new Error('Category not found'), { status: 404 });
  }

  if (data.name && data.name !== category.name) {
    data.slug = await generateUniqueSlug(data.name, Category, id);
  }

  await category.update(data);
  return category.reload();
};

const deleteCategory = async (id) => {
  const category = await Category.findByPk(id);
  if (!category) {
    throw Object.assign(new Error('Category not found'), { status: 404 });
  }

  // Check if category has active products
  const productCount = await Product.count({ where: { categoryId: id, isActive: true } });
  if (productCount > 0) {
    throw Object.assign(
      new Error(`Cannot delete category with ${productCount} active product(s). Deactivate or reassign products first.`),
      { status: 409 }
    );
  }

  await category.update({ isActive: false });
  return { id, message: 'Category deactivated successfully' };
};

module.exports = {
  getCategories,
  getCategoryBySlug,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
};
