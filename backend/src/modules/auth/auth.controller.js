const Joi = require('joi');
const { successResponse, errorResponse } = require('../../utils/response');
const { sendOtpSMS } = require('../../utils/sms');
const {
  loginService,
  sendOtpService,
  verifyOtpService,
  getMeService,
  changePasswordService
} = require('./auth.service');

const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required'
  }),
  password: Joi.string().min(6).required().messages({
    'any.required': 'Password is required'
  })
});

const sendOtpSchema = Joi.object({
  phone: Joi.string().pattern(/^[6-9]\d{9}$/).required().messages({
    'string.pattern.base': 'Please provide a valid 10-digit Indian mobile number',
    'any.required': 'Phone number is required'
  })
});

const verifyOtpSchema = Joi.object({
  phone: Joi.string().pattern(/^[6-9]\d{9}$/).required(),
  otp: Joi.string().length(6).pattern(/^\d{6}$/).required().messages({
    'string.length': 'OTP must be 6 digits',
    'string.pattern.base': 'OTP must be 6 digits',
    'any.required': 'OTP is required'
  })
});

const login = async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body, { abortEarly: false });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    const result = await loginService(value);
    return successResponse(res, result, 'Login successful');
  } catch (err) {
    next(err);
  }
};

const sendOtp = async (req, res, next) => {
  try {
    const { error, value } = sendOtpSchema.validate(req.body, { abortEarly: false });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    const { otp, phone } = await sendOtpService(value);

    // Send OTP via SMS
    const smsResult = await sendOtpSMS(phone, otp);

    // In development, include OTP in response for testing
    const responseData = { phone };
    if (process.env.NODE_ENV === 'development') {
      responseData.otp = otp;
      responseData.smsSent = smsResult.success;
    } else {
      responseData.smsSent = smsResult.success;
    }

    return successResponse(res, responseData, 'OTP sent successfully');
  } catch (err) {
    next(err);
  }
};

const verifyOtp = async (req, res, next) => {
  try {
    const { error, value } = verifyOtpSchema.validate(req.body, { abortEarly: false });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    const result = await verifyOtpService(value);
    return successResponse(res, result, 'OTP verified successfully');
  } catch (err) {
    next(err);
  }
};

const getMe = async (req, res, next) => {
  try {
    const user = await getMeService(req.user.id);
    return successResponse(res, { user }, 'User retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const changePassword = async (req, res, next) => {
  try {
    const schema = Joi.object({
      currentPassword: Joi.string().required(),
      newPassword: Joi.string().min(8).required().messages({
        'string.min': 'New password must be at least 8 characters'
      })
    });

    const { error, value } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    const result = await changePasswordService(req.user.id, value);
    return successResponse(res, result, 'Password changed successfully');
  } catch (err) {
    next(err);
  }
};

module.exports = { login, sendOtp, verifyOtp, getMe, changePassword };
