const crypto = require('crypto');
const axios = require('axios');
const { Op, fn, col, literal, QueryTypes } = require('sequelize');
const { Order, OrderItem, Product, sequelize } = require('../../models');
const generateOrderNumber = require('../../utils/generateOrderNumber');
const { sendOrderConfirmation, sendOrderStatusUpdate } = require('../../utils/email');
const { sendOrderSMS } = require('../../utils/sms');

const placeOrder = async (orderData) => {
  const {
    customerName,
    customerEmail,
    customerPhone,
    shippingAddress,
    items,
    paymentMethod = 'cod',
    couponCode,
    notes
  } = orderData;

  if (!items || items.length === 0) {
    throw Object.assign(new Error('Order must contain at least one item'), { status: 400 });
  }

  // Validate and fetch products from DB
  const productIds = items.map((i) => i.productId).filter(Boolean);
  const dbProducts = await Product.findAll({
    where: { id: { [Op.in]: productIds }, isActive: true }
  });

  const productMap = new Map(dbProducts.map((p) => [p.id, p]));

  let subtotal = 0;
  const validatedItems = [];
  const itemSnapshots = [];

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product) {
      throw Object.assign(new Error(`Product not found: ${item.productId}`), { status: 400 });
    }

    const qty = parseInt(item.quantity);
    if (!qty || qty < 1) {
      throw Object.assign(new Error(`Invalid quantity for product: ${product.name}`), { status: 400 });
    }

    if (product.stock < qty) {
      throw Object.assign(
        new Error(`Insufficient stock for "${product.name}". Available: ${product.stock}`),
        { status: 400 }
      );
    }

    const price = parseFloat(product.price);
    const total = price * qty;
    subtotal += total;

    validatedItems.push({
      productId: product.id,
      productName: product.name,
      productImage: (product.images && product.images[0]) || null,
      quantity: qty,
      price,
      total
    });

    itemSnapshots.push({
      productId: product.id,
      name: product.name,
      image: (product.images && product.images[0]) || null,
      quantity: qty,
      price,
      total,
      sku: product.sku
    });
  }

  const shippingCost = subtotal >= 500 ? 0 : 60;
  const discount = 0; // Can be extended for coupons
  const totalAmount = subtotal + shippingCost - discount;

  const orderNumber = await generateOrderNumber(Order);

  const t = await sequelize.transaction();

  try {
    const order = await Order.create(
      {
        orderNumber,
        customerName,
        customerEmail: customerEmail || null,
        customerPhone,
        shippingAddress,
        items: itemSnapshots,
        subtotal,
        shippingCost,
        discount,
        totalAmount,
        paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'pending' : 'pending',
        orderStatus: 'pending',
        notes: notes || null,
        couponCode: couponCode || null
      },
      { transaction: t }
    );

    await OrderItem.bulkCreate(
      validatedItems.map((item) => ({ ...item, orderId: order.id })),
      { transaction: t }
    );

    // Decrement stock
    for (const item of validatedItems) {
      await Product.decrement('stock', {
        by: item.quantity,
        where: { id: item.productId },
        transaction: t
      });
    }

    await t.commit();

    // Send notifications (fire and forget)
    sendOrderConfirmation(order).catch(() => {});
    sendOrderSMS(customerPhone, orderNumber, 'pending').catch(() => {});

    return order;
  } catch (err) {
    await t.rollback();
    throw err;
  }
};

const createRazorpayOrder = async (amount) => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const secret = process.env.RAZORPAY_SECRET;

  if (!keyId || !secret) {
    throw Object.assign(new Error('Razorpay credentials not configured'), { status: 503 });
  }

  const amountInPaise = Math.round(parseFloat(amount) * 100);

  try {
    const response = await axios.post(
      'https://api.razorpay.com/v1/orders',
      {
        amount: amountInPaise,
        currency: 'INR',
        receipt: `mbp_${Date.now()}`
      },
      {
        auth: { username: keyId, password: secret },
        headers: { 'Content-Type': 'application/json' },
        timeout: 10000
      }
    );

    return response.data;
  } catch (err) {
    const msg = err.response?.data?.error?.description || 'Failed to create Razorpay order';
    throw Object.assign(new Error(msg), { status: 502 });
  }
};

const verifyPayment = async ({ razorpayOrderId, razorpayPaymentId, razorpaySignature, orderId }) => {
  const secret = process.env.RAZORPAY_SECRET;

  if (!secret) {
    throw Object.assign(new Error('Razorpay credentials not configured'), { status: 503 });
  }

  // Verify HMAC signature
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  if (expectedSignature !== razorpaySignature) {
    throw Object.assign(new Error('Payment signature verification failed'), { status: 400 });
  }

  // Update order payment status
  const order = await Order.findByPk(orderId);
  if (!order) {
    throw Object.assign(new Error('Order not found'), { status: 404 });
  }

  await order.update({
    paymentStatus: 'paid',
    paymentId: razorpayPaymentId,
    razorpayOrderId,
    orderStatus: 'confirmed'
  });

  sendOrderConfirmation(order).catch(() => {});
  sendOrderSMS(order.customerPhone, order.orderNumber, 'confirmed').catch(() => {});

  return order.reload();
};

const trackOrder = async (orderNumber) => {
  const order = await Order.findOne({
    where: { orderNumber },
    include: [{ model: OrderItem, as: 'orderItems' }]
  });

  if (!order) {
    throw Object.assign(new Error('Order not found'), { status: 404 });
  }

  // Return limited info for public tracking
  return {
    orderNumber: order.orderNumber,
    orderStatus: order.orderStatus,
    paymentStatus: order.paymentStatus,
    paymentMethod: order.paymentMethod,
    customerName: order.customerName,
    shippingAddress: order.shippingAddress,
    items: order.items,
    subtotal: order.subtotal,
    shippingCost: order.shippingCost,
    discount: order.discount,
    totalAmount: order.totalAmount,
    createdAt: order.createdAt,
    updatedAt: order.updatedAt
  };
};

const getMyOrders = async (phone) => {
  if (!phone) {
    throw Object.assign(new Error('Phone number is required'), { status: 400 });
  }

  const cleanPhone = phone.replace(/\D/g, '').slice(-10);

  const orders = await Order.findAll({
    where: { customerPhone: { [Op.like]: `%${cleanPhone}` } },
    order: [['createdAt', 'DESC']],
    limit: 20
  });

  return orders;
};

const getOrders = async (filters = {}) => {
  const {
    orderStatus,
    paymentStatus,
    paymentMethod,
    search,
    startDate,
    endDate,
    page = 1,
    limit = 20,
    sort = 'newest'
  } = filters;

  const where = {};

  if (orderStatus) where.orderStatus = orderStatus;
  if (paymentStatus) where.paymentStatus = paymentStatus;
  if (paymentMethod) where.paymentMethod = paymentMethod;

  if (search) {
    where[Op.or] = [
      { orderNumber: { [Op.iLike]: `%${search}%` } },
      { customerName: { [Op.iLike]: `%${search}%` } },
      { customerPhone: { [Op.iLike]: `%${search}%` } },
      { customerEmail: { [Op.iLike]: `%${search}%` } }
    ];
  }

  if (startDate || endDate) {
    where.createdAt = {};
    if (startDate) where.createdAt[Op.gte] = new Date(startDate);
    if (endDate) where.createdAt[Op.lte] = new Date(endDate);
  }

  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
  const offset = (pageNum - 1) * limitNum;

  const order = sort === 'oldest' ? [['createdAt', 'ASC']] : [['createdAt', 'DESC']];

  const { count, rows } = await Order.findAndCountAll({
    where,
    order,
    limit: limitNum,
    offset,
    include: [{ model: OrderItem, as: 'orderItems' }]
  });

  return {
    orders: rows,
    pagination: {
      total: count,
      page: pageNum,
      limit: limitNum,
      totalPages: Math.ceil(count / limitNum),
      hasNext: pageNum < Math.ceil(count / limitNum),
      hasPrev: pageNum > 1
    }
  };
};

const getOrderById = async (id) => {
  const order = await Order.findByPk(id, {
    include: [{ model: OrderItem, as: 'orderItems' }]
  });

  if (!order) {
    throw Object.assign(new Error('Order not found'), { status: 404 });
  }

  return order;
};

const updateOrderStatus = async (id, { orderStatus, paymentStatus }) => {
  const order = await Order.findByPk(id);
  if (!order) {
    throw Object.assign(new Error('Order not found'), { status: 404 });
  }

  const validStatuses = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
  if (orderStatus && !validStatuses.includes(orderStatus)) {
    throw Object.assign(new Error(`Invalid order status: ${orderStatus}`), { status: 400 });
  }

  const validPaymentStatuses = ['pending', 'paid', 'failed', 'refunded'];
  if (paymentStatus && !validPaymentStatuses.includes(paymentStatus)) {
    throw Object.assign(new Error(`Invalid payment status: ${paymentStatus}`), { status: 400 });
  }

  const updates = {};
  if (orderStatus) updates.orderStatus = orderStatus;
  if (paymentStatus) updates.paymentStatus = paymentStatus;

  await order.update(updates);
  await order.reload();

  // Send notifications
  if (orderStatus) {
    sendOrderStatusUpdate(order).catch(() => {});
    sendOrderSMS(order.customerPhone, order.orderNumber, orderStatus).catch(() => {});
  }

  return order;
};

const getOrderAnalytics = async () => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

  const [
    totalOrders,
    thisMonthOrders,
    lastMonthOrders,
    statusCounts,
    revenueStats,
    recentOrders
  ] = await Promise.all([
    Order.count(),
    Order.count({ where: { createdAt: { [Op.gte]: startOfMonth } } }),
    Order.count({ where: { createdAt: { [Op.between]: [startOfLastMonth, endOfLastMonth] } } }),
    Order.findAll({
      attributes: ['orderStatus', [fn('COUNT', col('id')), 'count']],
      group: ['orderStatus'],
      raw: true
    }),
    Order.findAll({
      attributes: [
        [fn('SUM', col('totalAmount')), 'totalRevenue'],
        [fn('AVG', col('totalAmount')), 'avgOrderValue'],
        [fn('COUNT', col('id')), 'count']
      ],
      where: { paymentStatus: 'paid' },
      raw: true
    }),
    Order.findAll({
      order: [['createdAt', 'DESC']],
      limit: 5
    })
  ]);

  // Revenue by month (last 6 months)
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
  const monthlyRevenue = await sequelize.query(
    `SELECT
      DATE_TRUNC('month', "createdAt") as month,
      SUM("totalAmount") as revenue,
      COUNT(id) as orders
    FROM orders
    WHERE "createdAt" >= :sixMonthsAgo AND "paymentStatus" = 'paid'
    GROUP BY DATE_TRUNC('month', "createdAt")
    ORDER BY month ASC`,
    {
      replacements: { sixMonthsAgo },
      type: QueryTypes.SELECT
    }
  );

  const revenue = revenueStats[0] || {};

  return {
    totalOrders,
    thisMonthOrders,
    lastMonthOrders,
    totalRevenue: parseFloat(revenue.totalRevenue || 0).toFixed(2),
    avgOrderValue: parseFloat(revenue.avgOrderValue || 0).toFixed(2),
    paidOrders: parseInt(revenue.count || 0),
    ordersByStatus: statusCounts.reduce((acc, s) => {
      acc[s.orderStatus] = parseInt(s.count);
      return acc;
    }, {}),
    recentOrders,
    monthlyRevenue
  };
};

module.exports = {
  placeOrder,
  createRazorpayOrder,
  verifyPayment,
  trackOrder,
  getMyOrders,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getOrderAnalytics
};
