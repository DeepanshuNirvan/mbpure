const { Op, fn, col, literal } = require('sequelize');
const { Product, Category, Review } = require('../../models');
const { generateUniqueSlug } = require('../../utils/slugify');

const getProducts = async (filters = {}) => {
  const {
    categoryId,
    minPrice,
    maxPrice,
    tags,
    search,
    isFeatured,
    isBestSeller,
    isNew,
    sort = 'newest',
    page = 1,
    limit = 12,
    isActive = true
  } = filters;

  const where = {};

  if (isActive !== undefined && isActive !== 'all') {
    where.isActive = isActive === 'false' ? false : true;
  }

  if (categoryId) {
    where.categoryId = categoryId;
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    where.price = {};
    if (minPrice !== undefined) where.price[Op.gte] = parseFloat(minPrice);
    if (maxPrice !== undefined) where.price[Op.lte] = parseFloat(maxPrice);
  }

  if (tags) {
    const tagArray = Array.isArray(tags) ? tags : tags.split(',').map((t) => t.trim());
    where.tags = { [Op.overlap]: tagArray };
  }

  if (search) {
    where[Op.or] = [
      { name: { [Op.iLike]: `%${search}%` } },
      { shortDescription: { [Op.iLike]: `%${search}%` } },
      { description: { [Op.iLike]: `%${search}%` } }
    ];
  }

  if (isFeatured !== undefined) where.isFeatured = isFeatured === 'true' || isFeatured === true;
  if (isBestSeller !== undefined) where.isBestSeller = isBestSeller === 'true' || isBestSeller === true;
  if (isNew !== undefined) where.isNew = isNew === 'true' || isNew === true;

  const sortOptions = {
    price_asc: [['price', 'ASC']],
    price_desc: [['price', 'DESC']],
    newest: [['createdAt', 'DESC']],
    popular: [['viewCount', 'DESC']],
    name_asc: [['name', 'ASC']]
  };

  const order = sortOptions[sort] || sortOptions.newest;
  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
  const offset = (pageNum - 1) * limitNum;

  const { count, rows } = await Product.findAndCountAll({
    where,
    order,
    limit: limitNum,
    offset,
    include: [
      {
        model: Category,
        as: 'category',
        attributes: ['id', 'name', 'slug']
      }
    ]
  });

  return {
    products: rows,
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

const getProductBySlug = async (slug) => {
  const product = await Product.findOne({
    where: { slug, isActive: true },
    include: [
      { model: Category, as: 'category', attributes: ['id', 'name', 'slug'] },
      {
        model: Review,
        as: 'reviews',
        where: { isApproved: true },
        required: false,
        order: [['createdAt', 'DESC']],
        limit: 10
      }
    ]
  });

  if (!product) {
    throw Object.assign(new Error('Product not found'), { status: 404 });
  }

  // Increment view count (fire and forget)
  Product.increment('viewCount', { where: { id: product.id } }).catch(() => {});

  return product;
};

const getProductById = async (id) => {
  const product = await Product.findByPk(id, {
    include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }]
  });

  if (!product) {
    throw Object.assign(new Error('Product not found'), { status: 404 });
  }

  return product;
};

const createProduct = async (data) => {
  const slug = await generateUniqueSlug(data.name, Product);

  const product = await Product.create({
    ...data,
    slug
  });

  return getProductById(product.id);
};

const updateProduct = async (id, data) => {
  const product = await Product.findByPk(id);
  if (!product) {
    throw Object.assign(new Error('Product not found'), { status: 404 });
  }

  // Regenerate slug if name changed
  if (data.name && data.name !== product.name) {
    data.slug = await generateUniqueSlug(data.name, Product, id);
  }

  await product.update(data);
  return getProductById(id);
};

const deleteProduct = async (id) => {
  const product = await Product.findByPk(id);
  if (!product) {
    throw Object.assign(new Error('Product not found'), { status: 404 });
  }

  // Soft delete
  await product.update({ isActive: false });
  return { id, message: 'Product deactivated successfully' };
};

const updateStock = async (id, quantity) => {
  const product = await Product.findByPk(id);
  if (!product) {
    throw Object.assign(new Error('Product not found'), { status: 404 });
  }

  const newStock = parseInt(quantity);
  if (isNaN(newStock) || newStock < 0) {
    throw Object.assign(new Error('Invalid stock quantity'), { status: 400 });
  }

  await product.update({ stock: newStock });
  return { id, stock: newStock };
};

const addProductImages = async (id, imageUrls) => {
  const product = await Product.findByPk(id);
  if (!product) {
    throw Object.assign(new Error('Product not found'), { status: 404 });
  }

  const currentImages = product.images || [];
  const updatedImages = [...currentImages, ...imageUrls];

  await product.update({ images: updatedImages });
  return { id, images: updatedImages };
};

const removeProductImage = async (id, imageIndex) => {
  const product = await Product.findByPk(id);
  if (!product) {
    throw Object.assign(new Error('Product not found'), { status: 404 });
  }

  const images = [...(product.images || [])];
  const idx = parseInt(imageIndex);

  if (isNaN(idx) || idx < 0 || idx >= images.length) {
    throw Object.assign(new Error('Invalid image index'), { status: 400 });
  }

  images.splice(idx, 1);
  await product.update({ images });
  return { id, images };
};

const getFeaturedProducts = async (limit = 8) => {
  return Product.findAll({
    where: { isFeatured: true, isActive: true },
    include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }],
    order: [['viewCount', 'DESC']],
    limit: parseInt(limit)
  });
};

const getBestsellers = async (limit = 8) => {
  return Product.findAll({
    where: { isBestSeller: true, isActive: true },
    include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }],
    order: [['viewCount', 'DESC']],
    limit: parseInt(limit)
  });
};

const getProductReviews = async (productId, { page = 1, limit = 10 } = {}) => {
  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
  const offset = (pageNum - 1) * limitNum;

  const { count, rows } = await Review.findAndCountAll({
    where: { productId, isApproved: true },
    order: [['createdAt', 'DESC']],
    limit: limitNum,
    offset
  });

  return {
    reviews: rows,
    pagination: {
      total: count,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(count / limitNum)
    }
  };
};

const addReview = async (productId, data) => {
  const product = await Product.findByPk(productId);
  if (!product || !product.isActive) {
    throw Object.assign(new Error('Product not found'), { status: 404 });
  }

  const review = await Review.create({
    productId,
    customerName: data.customerName,
    customerPhone: data.customerPhone || null,
    rating: data.rating,
    comment: data.comment || null,
    isApproved: false
  });

  return review;
};

module.exports = {
  getProducts,
  getProductBySlug,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  updateStock,
  addProductImages,
  removeProductImage,
  getFeaturedProducts,
  getBestsellers,
  getProductReviews,
  addReview
};
