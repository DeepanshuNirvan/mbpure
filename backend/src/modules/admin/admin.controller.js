const Joi = require('joi');
const { successResponse, errorResponse, paginatedResponse } = require('../../utils/response');
const adminService = require('./admin.service');

const getDashboard = async (req, res, next) => {
  try {
    const stats = await adminService.getDashboardStats();
    return successResponse(res, stats, 'Dashboard data retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const getOrders = async (req, res, next) => {
  try {
    const { orders, pagination } = await adminService.getAdminOrders(req.query);
    return paginatedResponse(res, orders, pagination, 'Orders retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const getProducts = async (req, res, next) => {
  try {
    const { products, pagination } = await adminService.getAdminProducts(req.query);
    return paginatedResponse(res, products, pagination, 'Products retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const getCustomers = async (req, res, next) => {
  try {
    const { customers, pagination } = await adminService.getCustomers(req.query);
    return paginatedResponse(res, customers, pagination, 'Customers retrieved successfully');
  } catch (err) {
    next(err);
  }
};

const bulkUpdateSettings = async (req, res, next) => {
  try {
    const schema = Joi.object().pattern(
      Joi.string(),
      Joi.alternatives().try(Joi.string(), Joi.number(), Joi.boolean())
    ).min(1);

    const { error, value } = schema.validate(req.body);
    if (error) {
      return errorResponse(res, 'Invalid settings payload', 400);
    }

    const results = await adminService.bulkUpdateSettings(value);
    return successResponse(res, { updated: results }, 'Settings updated successfully');
  } catch (err) {
    next(err);
  }
};

const getRevenueChart = async (req, res, next) => {
  try {
    const data = await adminService.getRevenueChart(req.query.period || '7d');
    return successResponse(res, data, 'Revenue chart data');
  } catch (err) {
    next(err);
  }
};

module.exports = { getDashboard, getRevenueChart, getOrders, getProducts, getCustomers, bulkUpdateSettings };
