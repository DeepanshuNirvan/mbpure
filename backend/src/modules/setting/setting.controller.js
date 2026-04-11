const Joi = require('joi');
const { successResponse, errorResponse } = require('../../utils/response');
const settingService = require('./setting.service');

const getSettings = async (req, res, next) => {
  try {
    const settings = await settingService.getSettings({ group: req.query.group });
    return successResponse(res, { settings }, 'Settings retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const getPublicSettings = async (req, res, next) => {
  try {
    const settings = await settingService.getPublicSettings();
    return successResponse(res, { settings }, 'Settings retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const updateSetting = async (req, res, next) => {
  try {
    const schema = Joi.object({
      value: Joi.alternatives()
        .try(Joi.string(), Joi.number(), Joi.boolean(), Joi.object(), Joi.array())
        .required(),
      type: Joi.string().valid('string', 'json', 'boolean', 'number').optional(),
      description: Joi.string().optional()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return errorResponse(res, error.details[0].message.replace(/['"]/g, ''), 400);
    }

    const result = await settingService.updateSetting(req.params.key, value);
    return successResponse(res, result, 'Setting updated successfully');
  } catch (err) {
    next(err);
  }
};

const bulkUpdateSettings = async (req, res, next) => {
  try {
    // Support both JSON body and multipart/form-data (with optional logo upload)
    let settingsObj = req.body;

    if (typeof req.body.settings === 'string') {
      try { settingsObj = JSON.parse(req.body.settings); } catch { /* ignore */ }
    }

    // If a logo file was uploaded, store its URL and inject into settings
    if (req.file) {
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      const relativePath = req.file.path.replace(/\\/g, '/').split('uploads/')[1];
      settingsObj.logo = `${baseUrl}/uploads/${relativePath}`;
    }

    if (!settingsObj || typeof settingsObj !== 'object' || Object.keys(settingsObj).length === 0) {
      return errorResponse(res, 'Settings object is required', 400);
    }

    const results = await settingService.bulkUpdateSettings(settingsObj);
    return successResponse(res, { updated: results }, 'Settings updated successfully');
  } catch (err) {
    next(err);
  }
};

const initializeSettings = async (req, res, next) => {
  try {
    const results = await settingService.initializeSettings();
    const created = results.filter((r) => r.created).length;
    const skipped = results.filter((r) => !r.created).length;

    return successResponse(
      res,
      { results, created, skipped },
      `Settings initialized: ${created} created, ${skipped} already existed`
    );
  } catch (err) {
    next(err);
  }
};

module.exports = { getSettings, getPublicSettings, updateSetting, bulkUpdateSettings, initializeSettings };
