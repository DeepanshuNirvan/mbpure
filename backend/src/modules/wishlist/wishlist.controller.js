const Joi = require('joi');
const { successResponse, errorResponse } = require('../../utils/response');
const wishlistService = require('./wishlist.service');

const getWishlist = async (req, res, next) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.query.sessionId;

    if (!sessionId) {
      return errorResponse(res, 'Session ID is required (x-session-id header or sessionId query param)', 400);
    }

    const items = await wishlistService.getWishlist(sessionId);
    return successResponse(res, { items, count: items.length }, 'Wishlist retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const addToWishlist = async (req, res, next) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.body.sessionId;

    if (!sessionId) {
      return errorResponse(res, 'Session ID is required (x-session-id header or body.sessionId)', 400);
    }

    const schema = Joi.object({
      productId: Joi.string().uuid().required(),
      sessionId: Joi.string().optional()
    });

    const { error, value } = schema.validate(req.body, { allowUnknown: true });
    if (error) {
      return errorResponse(res, error.details[0].message.replace(/['"]/g, ''), 400);
    }

    const result = await wishlistService.addToWishlist(sessionId, value.productId);
    return successResponse(res, result, result.message, 201);
  } catch (err) {
    next(err);
  }
};

const removeFromWishlist = async (req, res, next) => {
  try {
    const sessionId = req.headers['x-session-id'] || req.query.sessionId;

    if (!sessionId) {
      return errorResponse(res, 'Session ID is required (x-session-id header or sessionId query param)', 400);
    }

    const { productId } = req.params;
    if (!productId) {
      return errorResponse(res, 'Product ID is required', 400);
    }

    const result = await wishlistService.removeFromWishlist(sessionId, productId);
    return successResponse(res, result, 'Removed from wishlist');
  } catch (err) {
    next(err);
  }
};

module.exports = { getWishlist, addToWishlist, removeFromWishlist };
