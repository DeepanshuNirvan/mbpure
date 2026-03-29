const { ValidationError, UniqueConstraintError, ForeignKeyConstraintError, DatabaseError } = require('sequelize');

const notFound = (req, res, next) => {
  const err = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
  err.status = 404;
  next(err);
};

const errorHandler = (err, req, res, next) => {
  let statusCode = err.status || err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  let errors = null;

  // Sequelize Validation Error
  if (err instanceof ValidationError) {
    statusCode = 422;
    message = 'Validation error';
    errors = err.errors.map((e) => ({
      field: e.path,
      message: e.message
    }));
  }

  // Sequelize Unique Constraint Error
  else if (err instanceof UniqueConstraintError) {
    statusCode = 409;
    message = 'Duplicate entry';
    errors = err.errors.map((e) => ({
      field: e.path,
      message: `${e.path} already exists`
    }));
  }

  // Sequelize Foreign Key Constraint Error
  else if (err instanceof ForeignKeyConstraintError) {
    statusCode = 422;
    message = 'Referenced record does not exist';
  }

  // Sequelize Database Error
  else if (err instanceof DatabaseError) {
    statusCode = 500;
    message = 'Database error';
    if (process.env.NODE_ENV === 'development') {
      errors = { detail: err.message };
    }
  }

  // JWT Errors
  else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid authentication token';
  }

  else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Authentication token has expired';
  }

  // Multer Errors
  else if (err.code === 'LIMIT_FILE_SIZE') {
    statusCode = 413;
    message = 'File size too large. Maximum 5MB allowed.';
  }

  else if (err.code === 'LIMIT_FILE_COUNT') {
    statusCode = 400;
    message = 'Too many files uploaded at once.';
  }

  else if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    statusCode = 400;
    message = `Unexpected file field: ${err.field}`;
  }

  // Log in development
  if (process.env.NODE_ENV === 'development') {
    console.error('[Error]', err.name || 'Error', '-', message);
    if (statusCode === 500) {
      console.error(err.stack);
    }
  }

  return res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors }),
    ...(process.env.NODE_ENV === 'development' && statusCode === 500 && { stack: err.stack })
  });
};

module.exports = { notFound, errorHandler };
