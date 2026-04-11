const Joi = require('joi');
const { successResponse, errorResponse, paginatedResponse } = require('../../utils/response');
const categoryService = require('./category.service');

const categorySchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  description: Joi.string().optional().allow('', null),
  imageUrl: Joi.string().uri().optional().allow('', null),
  isActive: Joi.boolean().default(true),
  displayOrder: Joi.number().integer().min(0).default(0),
  metaTitle: Joi.string().max(255).optional().allow('', null),
  metaDescription: Joi.string().optional().allow('', null)
});

const categoryUpdateSchema = categorySchema.fork(['name'], (f) => f.optional());

const getCategories = async (req, res, next) => {
  try {
    const includeInactive = req.query.includeInactive === 'true' && req.user?.role === 'admin';
    const categories = await categoryService.getCategories({ includeInactive });
    return successResponse(res, { categories }, 'Categories retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const getCategory = async (req, res, next) => {
  try {
    const result = await categoryService.getCategoryBySlug(req.params.slug, req.query);
    return paginatedResponse(res, result.products, result.pagination, 'Category retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const createCategory = async (req, res, next) => {
  try {
    const body = { ...req.body };
    // Handle uploaded image file
    if (req.file) {
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      const relativePath = req.file.path.replace(/\\/g, '/').split('uploads/')[1];
      body.imageUrl = `${baseUrl}/uploads/${relativePath}`;
    }
    // Coerce boolean strings from FormData
    if (body.isActive !== undefined) body.isActive = body.isActive === 'true' || body.isActive === true;
    if (body.displayOrder !== undefined && body.displayOrder !== '') body.displayOrder = parseInt(body.displayOrder, 10);

    const { error, value } = categorySchema.validate(body, { abortEarly: false, allowUnknown: true, stripUnknown: true });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    const category = await categoryService.createCategory(value);
    return successResponse(res, { category }, 'Category created successfully', 201);
  } catch (err) {
    next(err);
  }
};

const updateCategory = async (req, res, next) => {
  try {
    const body = { ...req.body };
    // Handle uploaded image file
    if (req.file) {
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      const relativePath = req.file.path.replace(/\\/g, '/').split('uploads/')[1];
      body.imageUrl = `${baseUrl}/uploads/${relativePath}`;
    }
    // Coerce types from FormData
    if (body.isActive !== undefined) body.isActive = body.isActive === 'true' || body.isActive === true;
    if (body.displayOrder !== undefined && body.displayOrder !== '') body.displayOrder = parseInt(body.displayOrder, 10);

    const { error, value } = categoryUpdateSchema.validate(body, { abortEarly: false, allowUnknown: true, stripUnknown: true });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    const category = await categoryService.updateCategory(req.params.id, value);
    return successResponse(res, { category }, 'Category updated successfully');
  } catch (err) {
    next(err);
  }
};

const deleteCategory = async (req, res, next) => {
  try {
    const result = await categoryService.deleteCategory(req.params.id);
    return successResponse(res, result, 'Category deleted successfully');
  } catch (err) {
    next(err);
  }
};

module.exports = { getCategories, getCategory, createCategory, updateCategory, deleteCategory };
