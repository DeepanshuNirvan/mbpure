const { successResponse, errorResponse, paginatedResponse } = require('../../utils/response');
const mediaService = require('./media.service');

const VALID_TYPES = ['image', 'logo', 'banner', 'product', 'blog', 'other'];

const uploadMedia = async (req, res, next) => {
  try {
    if (!req.file) {
      return errorResponse(res, 'No file uploaded', 400);
    }

    const { type, altText } = req.body;

    if (type && !VALID_TYPES.includes(type)) {
      return errorResponse(res, `Invalid media type. Must be one of: ${VALID_TYPES.join(', ')}`, 400);
    }

    const media = await mediaService.uploadMedia({ file: req.file, type, altText, req });
    return successResponse(res, { media }, 'File uploaded successfully', 201);
  } catch (err) {
    next(err);
  }
};

const getMedia = async (req, res, next) => {
  try {
    const { media, pagination } = await mediaService.getMedia(req.query);
    return paginatedResponse(res, media, pagination, 'Media retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const deleteMedia = async (req, res, next) => {
  try {
    const result = await mediaService.deleteMedia(req.params.id);
    return successResponse(res, result, 'Media deleted successfully');
  } catch (err) {
    next(err);
  }
};

module.exports = { uploadMedia, getMedia, deleteMedia };
