const { Op } = require('sequelize');

/**
 * Generates a unique order number in format MBP-YYYYMMDD-XXX
 * e.g., MBP-20240115-001
 */
const generateOrderNumber = async (OrderModel) => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  const dateStr = `${year}${month}${day}`;
  const prefix = `MBP-${dateStr}-`;

  // Find today's last order number
  const lastOrder = await OrderModel.findOne({
    where: {
      orderNumber: { [Op.like]: `${prefix}%` }
    },
    order: [['createdAt', 'DESC']]
  });

  let sequence = 1;
  if (lastOrder) {
    const parts = lastOrder.orderNumber.split('-');
    const lastSeq = parseInt(parts[parts.length - 1], 10);
    if (!isNaN(lastSeq)) {
      sequence = lastSeq + 1;
    }
  }

  const paddedSeq = String(sequence).padStart(3, '0');
  return `${prefix}${paddedSeq}`;
};

module.exports = generateOrderNumber;
