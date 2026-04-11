const { Op, fn, col, literal, QueryTypes } = require('sequelize');
const { Order, OrderItem, Product, Category, Setting, sequelize } = require('../../models');

const getDashboardStats = async () => {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

  const [
    totalOrders,
    todayOrders,
    monthOrders,
    lastMonthOrders,
    totalProducts,
    activeProducts,
    totalCategories,
    pendingOrders,
    revenueResult,
    monthRevenueResult,
    recentOrders,
    statusCounts
  ] = await Promise.all([
    Order.count(),
    Order.count({ where: { createdAt: { [Op.gte]: startOfToday } } }),
    Order.count({ where: { createdAt: { [Op.gte]: startOfMonth } } }),
    Order.count({ where: { createdAt: { [Op.between]: [startOfLastMonth, endOfLastMonth] } } }),
    Product.count(),
    Product.count({ where: { isActive: true } }),
    Category.count({ where: { isActive: true } }),
    Order.count({ where: { orderStatus: 'pending' } }),
    Order.findOne({
      attributes: [[fn('SUM', col('totalAmount')), 'total']],
      where: { paymentStatus: 'paid' },
      raw: true
    }),
    Order.findOne({
      attributes: [[fn('SUM', col('totalAmount')), 'total']],
      where: { paymentStatus: 'paid', createdAt: { [Op.gte]: startOfMonth } },
      raw: true
    }),
    Order.findAll({
      order: [['createdAt', 'DESC']],
      limit: 8,
      attributes: [
        'id', 'orderNumber', 'customerName', 'customerPhone',
        'totalAmount', 'orderStatus', 'paymentStatus', 'createdAt'
      ]
    }),
    Order.findAll({
      attributes: ['orderStatus', [fn('COUNT', col('id')), 'count']],
      group: ['orderStatus'],
      raw: true
    })
  ]);

  // Revenue chart (last 6 months)
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  const monthlyRevenue = await sequelize.query(
    `SELECT
      TO_CHAR(DATE_TRUNC('month', "createdAt"), 'Mon YYYY') as month,
      COALESCE(SUM("totalAmount"), 0) as revenue,
      COUNT(id) as orders
    FROM orders
    WHERE "createdAt" >= :sixMonthsAgo AND "paymentStatus" = 'paid'
    GROUP BY DATE_TRUNC('month', "createdAt")
    ORDER BY DATE_TRUNC('month', "createdAt") ASC`,
    {
      replacements: { sixMonthsAgo },
      type: QueryTypes.SELECT
    }
  );

  // Top products by order count — avoid GROUP BY on JSONB images column
  const topProducts = await sequelize.query(
    `SELECT
      p.id, p.name, p.price,
      (SELECT images FROM products WHERE id = p.id) as images,
      COUNT(oi.id) as "orderCount",
      COALESCE(SUM(oi.quantity), 0) as "totalSold"
    FROM products p
    LEFT JOIN order_items oi ON p.id = oi."productId"
    GROUP BY p.id, p.name, p.price
    ORDER BY "totalSold" DESC NULLS LAST
    LIMIT 5`,
    { type: QueryTypes.SELECT }
  );

  const ordersByStatus = statusCounts.reduce((acc, s) => {
    acc[s.orderStatus] = parseInt(s.count);
    return acc;
  }, {});

  return {
    overview: {
      totalOrders,
      todayOrders,
      monthOrders,
      lastMonthOrders,
      totalProducts,
      activeProducts,
      totalCategories,
      pendingOrders,
      totalRevenue: parseFloat(revenueResult?.total || 0).toFixed(2),
      monthRevenue: parseFloat(monthRevenueResult?.total || 0).toFixed(2)
    },
    ordersByStatus,
    recentOrders,
    topProducts,
    monthlyRevenue
  };
};

const getAdminOrders = async (filters = {}) => {
  const {
    orderStatus,
    paymentStatus,
    search,
    startDate,
    endDate,
    page = 1,
    limit = 20
  } = filters;

  const where = {};
  if (orderStatus) where.orderStatus = orderStatus;
  if (paymentStatus) where.paymentStatus = paymentStatus;

  if (search) {
    where[Op.or] = [
      { orderNumber: { [Op.iLike]: `%${search}%` } },
      { customerName: { [Op.iLike]: `%${search}%` } },
      { customerPhone: { [Op.iLike]: `%${search}%` } }
    ];
  }

  if (startDate || endDate) {
    where.createdAt = {};
    if (startDate) where.createdAt[Op.gte] = new Date(startDate);
    if (endDate) where.createdAt[Op.lte] = new Date(new Date(endDate).setHours(23, 59, 59, 999));
  }

  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
  const offset = (pageNum - 1) * limitNum;

  const { count, rows } = await Order.findAndCountAll({
    where,
    order: [['createdAt', 'DESC']],
    limit: limitNum,
    offset
  });

  return {
    orders: rows,
    pagination: {
      total: count,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(count / limitNum)
    }
  };
};

const getAdminProducts = async (filters = {}) => {
  const { search, categoryId, isActive, page = 1, limit = 20 } = filters;

  const where = {};
  if (search) {
    where[Op.or] = [
      { name: { [Op.iLike]: `%${search}%` } },
      { sku: { [Op.iLike]: `%${search}%` } }
    ];
  }

  if (categoryId) where.categoryId = categoryId;
  if (isActive !== undefined) where.isActive = isActive === 'true';

  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
  const offset = (pageNum - 1) * limitNum;

  const { count, rows } = await Product.findAndCountAll({
    where,
    include: [{ model: Category, as: 'category', attributes: ['id', 'name'] }],
    order: [['createdAt', 'DESC']],
    limit: limitNum,
    offset
  });

  return {
    products: rows,
    pagination: {
      total: count,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(count / limitNum)
    }
  };
};

const getCustomers = async ({ page = 1, limit = 20, search } = {}) => {
  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
  const offset = (pageNum - 1) * limitNum;

  // Get unique customers from orders
  const whereClause = search
    ? `WHERE (o."customerName" ILIKE :search OR o."customerPhone" ILIKE :search OR o."customerEmail" ILIKE :search)`
    : '';

  const customers = await sequelize.query(
    `SELECT
      o."customerName",
      o."customerPhone",
      o."customerEmail",
      COUNT(o.id) as "orderCount",
      SUM(o."totalAmount") as "totalSpent",
      MAX(o."createdAt") as "lastOrderAt"
    FROM orders o
    ${whereClause}
    GROUP BY o."customerName", o."customerPhone", o."customerEmail"
    ORDER BY "lastOrderAt" DESC
    LIMIT :limit OFFSET :offset`,
    {
      replacements: {
        search: search ? `%${search}%` : undefined,
        limit: limitNum,
        offset
      },
      type: QueryTypes.SELECT
    }
  );

  const countResult = await sequelize.query(
    `SELECT COUNT(DISTINCT o."customerPhone") as total FROM orders o ${whereClause}`,
    {
      replacements: { search: search ? `%${search}%` : undefined },
      type: QueryTypes.SELECT
    }
  );

  const total = parseInt(countResult[0]?.total || 0);

  return {
    customers,
    pagination: {
      total,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(total / limitNum)
    }
  };
};

const bulkUpdateSettings = async (settings) => {
  const results = [];

  for (const [key, value] of Object.entries(settings)) {
    const [setting, created] = await Setting.findOrCreate({
      where: { key },
      defaults: { key, value: String(value), type: 'string' }
    });

    if (!created) {
      await setting.update({ value: String(value) });
    }

    results.push({ key, value: String(value), created });
  }

  return results;
};

const getRevenueChart = async (period = '7d') => {
  const days = period === '90d' ? 90 : period === '30d' ? 30 : 7;
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  // Use raw SQL for PostgreSQL-compatible date grouping
  const orders = await sequelize.query(
    `SELECT
      CAST("createdAt" AS DATE) as date,
      COALESCE(SUM("totalAmount"), 0) as revenue,
      COUNT(id) as orders
    FROM orders
    WHERE "createdAt" >= :startDate AND "paymentStatus" = 'paid'
    GROUP BY CAST("createdAt" AS DATE)
    ORDER BY CAST("createdAt" AS DATE) ASC`,
    {
      replacements: { startDate },
      type: QueryTypes.SELECT
    }
  );

  return orders.map((o) => ({
    date: o.date,
    revenue: parseFloat(o.revenue || 0),
    orders: parseInt(o.orders || 0),
  }));
};

module.exports = {
  getDashboardStats,
  getRevenueChart,
  getAdminOrders,
  getAdminProducts,
  getCustomers,
  bulkUpdateSettings
};
