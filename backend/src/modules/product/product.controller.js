const Joi = require('joi');
const path = require('path');
const { successResponse, errorResponse, paginatedResponse } = require('../../utils/response');
const productService = require('./product.service');

const productCreateSchema = Joi.object({
  name: Joi.string().min(2).max(255).required(),
  description: Joi.string().optional().allow(''),
  shortDescription: Joi.string().max(500).optional().allow(''),
  price: Joi.number().positive().required(),
  comparePrice: Joi.number().positive().optional().allow(null),
  sku: Joi.string().max(100).optional().allow('', null),
  stock: Joi.number().integer().min(0).default(0),
  categoryId: Joi.string().uuid().optional().allow('', null),
  tags: Joi.array().items(Joi.string()).default([]),
  isActive: Joi.boolean().default(true),
  isFeatured: Joi.boolean().default(false),
  isBestSeller: Joi.boolean().default(false),
  isNew: Joi.boolean().default(true),
  weight: Joi.number().positive().optional().allow(null),
  unit: Joi.string().valid('g', 'kg', 'ml', 'l', 'pcs').default('g'),
  nutritionalInfo: Joi.object().default({}),
  metaTitle: Joi.string().max(255).optional().allow('', null),
  metaDescription: Joi.string().optional().allow('', null),
  customBadge: Joi.string().max(60).optional().allow('', null),
  badgeColor: Joi.string().max(20).optional().allow('', null)
});

const productUpdateSchema = productCreateSchema.fork(
  ['name', 'price'],
  (field) => field.optional()
);

const reviewSchema = Joi.object({
  customerName: Joi.string().min(2).max(100).required(),
  customerPhone: Joi.string().pattern(/^[6-9]\d{9}$/).optional().allow('', null),
  rating: Joi.number().integer().min(1).max(5).required(),
  comment: Joi.string().max(1000).optional().allow('', null)
});

const getProducts = async (req, res, next) => {
  try {
    const { products, pagination } = await productService.getProducts(req.query);
    return paginatedResponse(res, products, pagination, 'Products retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const getProduct = async (req, res, next) => {
  try {
    const product = await productService.getProductBySlug(req.params.slug);
    return successResponse(res, { product }, 'Product retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const getFeaturedProducts = async (req, res, next) => {
  try {
    const limit = req.query.limit || 8;
    const products = await productService.getFeaturedProducts(limit);
    return successResponse(res, { products }, 'Featured products retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const getBestsellers = async (req, res, next) => {
  try {
    const limit = req.query.limit || 8;
    const products = await productService.getBestsellers(limit);
    return successResponse(res, { products }, 'Bestsellers retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const createProduct = async (req, res, next) => {
  try {
    // Parse stringified JSON fields sent via FormData
    const body = { ...req.body };
    if (typeof body.tags === 'string') {
      try { body.tags = JSON.parse(body.tags); } catch { body.tags = []; }
    }
    if (typeof body.nutritionalInfo === 'string') {
      try { body.nutritionalInfo = JSON.parse(body.nutritionalInfo); } catch { body.nutritionalInfo = {}; }
    }
    // Coerce boolean strings from FormData
    ['isActive', 'isFeatured', 'isBestSeller', 'isNew'].forEach(f => {
      if (body[f] !== undefined) body[f] = body[f] === 'true' || body[f] === true;
    });
    // Coerce numeric strings
    ['price', 'comparePrice', 'stock', 'weight'].forEach(f => {
      if (body[f] !== undefined && body[f] !== '') body[f] = parseFloat(body[f]);
    });

    const { error, value } = productCreateSchema.validate(body, { abortEarly: false, allowUnknown: true, stripUnknown: true });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    // Handle uploaded images
    if (req.files && req.files.length > 0) {
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      value.images = req.files.map((file) => {
        const relativePath = file.path.replace(/\\/g, '/').split('uploads/')[1];
        return { url: `${baseUrl}/uploads/${relativePath}`, alt: value.name };
      });
    }

    const product = await productService.createProduct(value);
    return successResponse(res, { product }, 'Product created successfully', 201);
  } catch (err) {
    next(err);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    // Parse stringified JSON fields sent via FormData
    const body = { ...req.body };
    if (typeof body.tags === 'string') {
      try { body.tags = JSON.parse(body.tags); } catch { body.tags = []; }
    }
    if (typeof body.nutritionalInfo === 'string') {
      try { body.nutritionalInfo = JSON.parse(body.nutritionalInfo); } catch { body.nutritionalInfo = {}; }
    }
    ['isActive', 'isFeatured', 'isBestSeller', 'isNew'].forEach(f => {
      if (body[f] !== undefined) body[f] = body[f] === 'true' || body[f] === true;
    });
    ['price', 'comparePrice', 'stock', 'weight'].forEach(f => {
      if (body[f] !== undefined && body[f] !== '') body[f] = parseFloat(body[f]);
    });

    const { error, value } = productUpdateSchema.validate(body, { abortEarly: false, allowUnknown: true, stripUnknown: true });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    // Handle newly uploaded images (merge with existing kept images)
    if (req.files && req.files.length > 0) {
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      const newImages = req.files.map((file) => {
        const relativePath = file.path.replace(/\\/g, '/').split('uploads/')[1];
        return { url: `${baseUrl}/uploads/${relativePath}`, alt: value.name || '' };
      });
      // existingImages sent from frontend as JSON string
      let existing = [];
      if (body.existingImages) {
        try { existing = JSON.parse(body.existingImages); } catch { existing = []; }
      }
      value.images = [...existing, ...newImages];
    } else if (body.existingImages) {
      try { value.images = JSON.parse(body.existingImages); } catch { /* keep current */ }
    }

    const product = await productService.updateProduct(req.params.id, value);
    return successResponse(res, { product }, 'Product updated successfully');
  } catch (err) {
    next(err);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const result = await productService.deleteProduct(req.params.id);
    return successResponse(res, result, 'Product deleted successfully');
  } catch (err) {
    next(err);
  }
};

const uploadProductImages = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return errorResponse(res, 'No images uploaded', 400);
    }

    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const imageUrls = req.files.map((file) => {
      const relativePath = file.path.replace(/\\/g, '/').split('uploads/')[1];
      return `${baseUrl}/uploads/${relativePath}`;
    });

    const result = await productService.addProductImages(req.params.id, imageUrls);
    return successResponse(res, result, 'Images uploaded successfully');
  } catch (err) {
    next(err);
  }
};

const removeProductImage = async (req, res, next) => {
  try {
    const result = await productService.removeProductImage(req.params.id, req.params.imageIndex);
    return successResponse(res, result, 'Image removed successfully');
  } catch (err) {
    next(err);
  }
};

const updateStock = async (req, res, next) => {
  try {
    const quantity = req.body.quantity !== undefined ? req.body.quantity : req.body.stock;
    if (quantity === undefined) {
      return errorResponse(res, 'Quantity is required', 400);
    }

    const result = await productService.updateStock(req.params.id, quantity);
    return successResponse(res, result, 'Stock updated successfully');
  } catch (err) {
    next(err);
  }
};

const getProductReviews = async (req, res, next) => {
  try {
    const { reviews, pagination } = await productService.getProductReviews(req.params.id, req.query);
    return paginatedResponse(res, reviews, pagination, 'Reviews retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const addReview = async (req, res, next) => {
  try {
    const { error, value } = reviewSchema.validate(req.body, { abortEarly: false });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    const review = await productService.addReview(req.params.id, value);
    return successResponse(res, { review }, 'Review submitted. It will be visible after approval.', 201);
  } catch (err) {
    next(err);
  }
};

const toggleField = async (req, res, next) => {
  try {
    const { Product } = require('../../models');
    const { field, value } = req.body;
    const allowed = ['isActive', 'isFeatured', 'isBestSeller', 'isNew'];
    if (!allowed.includes(field)) {
      return errorResponse(res, `Invalid field. Must be one of: ${allowed.join(', ')}`, 400);
    }
    const product = await Product.findByPk(req.params.id);
    if (!product) return errorResponse(res, 'Product not found', 404);
    const newValue = value !== undefined ? value : !product[field];
    await product.update({ [field]: newValue });
    return successResponse(res, { id: product.id, [field]: newValue }, 'Product field updated');
  } catch (err) {
    next(err);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const { Product, Category } = require('../../models');
    const product = await Product.findByPk(req.params.id, {
      include: [{ model: Category, as: 'category', attributes: ['id', 'name', 'slug'] }]
    });
    if (!product) return errorResponse(res, 'Product not found', 404);
    return successResponse(res, { product });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getProducts,
  getProduct,
  getFeaturedProducts,
  getBestsellers,
  createProduct,
  updateProduct,
  deleteProduct,
  uploadProductImages,
  removeProductImage,
  updateStock,
  getProductReviews,
  addReview,
  toggleField,
  getProductById,
};
