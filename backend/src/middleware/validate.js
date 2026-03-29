const { errorResponse } = require('../utils/response');

/**
 * Generic Joi validation middleware factory.
 * @param {Object} schema - Joi schema object with optional body, query, params keys
 * @param {string} [target='body'] - where to validate: 'body', 'query', 'params'
 */
const validate = (schema, target = 'body') => {
  return (req, res, next) => {
    const data = req[target];
    const { error, value } = schema.validate(data, {
      abortEarly: false,
      stripUnknown: true,
      allowUnknown: false
    });

    if (error) {
      const errors = error.details.map((d) => ({
        field: d.path.join('.'),
        message: d.message.replace(/['"]/g, '')
      }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    req[target] = value;
    next();
  };
};

/**
 * Validate multiple targets at once.
 * @param {Object} schemas - { body: JoiSchema, query: JoiSchema, params: JoiSchema }
 */
const validateMultiple = (schemas) => {
  return (req, res, next) => {
    const allErrors = [];

    for (const [target, schema] of Object.entries(schemas)) {
      const { error, value } = schema.validate(req[target], {
        abortEarly: false,
        stripUnknown: true,
        allowUnknown: target === 'query'
      });

      if (error) {
        const errs = error.details.map((d) => ({
          field: `${target}.${d.path.join('.')}`,
          message: d.message.replace(/['"]/g, '')
        }));
        allErrors.push(...errs);
      } else {
        req[target] = value;
      }
    }

    if (allErrors.length > 0) {
      return errorResponse(res, 'Validation failed', 422, allErrors);
    }

    next();
  };
};

module.exports = { validate, validateMultiple };
