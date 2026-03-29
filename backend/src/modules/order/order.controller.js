const Joi = require('joi');
const { successResponse, errorResponse, paginatedResponse } = require('../../utils/response');
const orderService = require('./order.service');

const addressSchema = Joi.object({
  street: Joi.string().min(3).max(300).required(),
  city: Joi.string().min(2).max(100).required(),
  state: Joi.string().min(2).max(100).required(),
  pincode: Joi.string().pattern(/^\d{6}$/).required().messages({
    'string.pattern.base': 'Pincode must be a 6-digit number'
  }),
  country: Joi.string().default('India')
});

const orderItemSchema = Joi.object({
  productId: Joi.string().uuid().required(),
  quantity: Joi.number().integer().min(1).required()
});

const placeOrderSchema = Joi.object({
  customerName: Joi.string().min(2).max(100).required(),
  customerEmail: Joi.string().email().optional().allow('', null),
  customerPhone: Joi.string().pattern(/^[6-9]\d{9}$/).required().messages({
    'string.pattern.base': 'Please provide a valid 10-digit Indian mobile number'
  }),
  shippingAddress: addressSchema.required(),
  items: Joi.array().items(orderItemSchema).min(1).required(),
  paymentMethod: Joi.string().valid('razorpay', 'cod').default('cod'),
  couponCode: Joi.string().max(50).optional().allow('', null),
  notes: Joi.string().max(500).optional().allow('', null)
});

const razorpayCreateSchema = Joi.object({
  amount: Joi.number().positive().required()
});

const razorpayVerifySchema = Joi.object({
  razorpayOrderId: Joi.string().required(),
  razorpayPaymentId: Joi.string().required(),
  razorpaySignature: Joi.string().required(),
  orderId: Joi.string().uuid().required()
});

const placeOrder = async (req, res, next) => {
  try {
    const { error, value } = placeOrderSchema.validate(req.body, { abortEarly: false });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    const order = await orderService.placeOrder(value);
    return successResponse(res, { order }, 'Order placed successfully', 201);
  } catch (err) {
    next(err);
  }
};

const createRazorpayOrder = async (req, res, next) => {
  try {
    const { error, value } = razorpayCreateSchema.validate(req.body);
    if (error) {
      return errorResponse(res, 'Amount is required', 400);
    }

    const razorpayOrder = await orderService.createRazorpayOrder(value.amount);
    return successResponse(res, { razorpayOrder }, 'Razorpay order created');
  } catch (err) {
    next(err);
  }
};

const verifyRazorpayPayment = async (req, res, next) => {
  try {
    const { error, value } = razorpayVerifySchema.validate(req.body, { abortEarly: false });
    if (error) {
      const errors = error.details.map((d) => ({ field: d.path.join('.'), message: d.message.replace(/['"]/g, '') }));
      return errorResponse(res, 'Validation failed', 422, errors);
    }

    const order = await orderService.verifyPayment(value);
    return successResponse(res, { order }, 'Payment verified successfully');
  } catch (err) {
    next(err);
  }
};

const trackOrder = async (req, res, next) => {
  try {
    const { orderNumber } = req.params;
    if (!orderNumber) {
      return errorResponse(res, 'Order number is required', 400);
    }

    const orderData = await orderService.trackOrder(orderNumber.toUpperCase());
    return successResponse(res, { order: orderData }, 'Order tracked successfully');
  } catch (err) {
    next(err);
  }
};

const getMyOrders = async (req, res, next) => {
  try {
    const { phone } = req.query;
    if (!phone) {
      return errorResponse(res, 'Phone number is required', 400);
    }

    const orders = await orderService.getMyOrders(phone);
    return successResponse(res, { orders }, 'Orders retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const getOrders = async (req, res, next) => {
  try {
    const { orders, pagination } = await orderService.getOrders(req.query);
    return paginatedResponse(res, orders, pagination, 'Orders retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const getOrder = async (req, res, next) => {
  try {
    const order = await orderService.getOrderById(req.params.id);
    return successResponse(res, { order }, 'Order retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const updateOrderStatus = async (req, res, next) => {
  try {
    const schema = Joi.object({
      orderStatus: Joi.string()
        .valid('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled')
        .optional(),
      paymentStatus: Joi.string()
        .valid('pending', 'paid', 'failed', 'refunded')
        .optional()
    }).or('orderStatus', 'paymentStatus');

    const { error, value } = schema.validate(req.body);
    if (error) {
      return errorResponse(res, error.details[0].message.replace(/['"]/g, ''), 400);
    }

    const order = await orderService.updateOrderStatus(req.params.id, value);
    return successResponse(res, { order }, 'Order status updated successfully');
  } catch (err) {
    next(err);
  }
};

const getAnalytics = async (req, res, next) => {
  try {
    const analytics = await orderService.getOrderAnalytics();
    return successResponse(res, analytics, 'Analytics retrieved successfully');
  } catch (err) {
    next(err);
  }
};

module.exports = {
  placeOrder,
  createRazorpayOrder,
  verifyRazorpayPayment,
  trackOrder,
  getMyOrders,
  getOrders,
  getOrder,
  updateOrderStatus,
  getAnalytics
};
