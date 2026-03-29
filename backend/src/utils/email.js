const nodemailer = require('nodemailer');

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    },
    tls: {
      rejectUnauthorized: false
    }
  });
};

const orderStatusLabels = {
  pending: 'Order Received',
  confirmed: 'Order Confirmed',
  processing: 'Being Processed',
  shipped: 'Out for Delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled'
};

const orderStatusColors = {
  pending: '#f59e0b',
  confirmed: '#3b82f6',
  processing: '#8b5cf6',
  shipped: '#06b6d4',
  delivered: '#10b981',
  cancelled: '#ef4444'
};

const buildEmailHeader = () => `
  <div style="background: linear-gradient(135deg, #2d6a4f 0%, #40916c 100%); padding: 30px 20px; text-align: center; border-radius: 8px 8px 0 0;">
    <h1 style="color: #ffffff; margin: 0; font-size: 28px; font-family: Arial, sans-serif; letter-spacing: 1px;">MB Pure</h1>
    <p style="color: #b7e4c7; margin: 5px 0 0; font-size: 13px; font-family: Arial, sans-serif;">Pure & Natural FMCG Products</p>
  </div>
`;

const buildEmailFooter = () => `
  <div style="background: #f9fafb; padding: 20px; text-align: center; border-radius: 0 0 8px 8px; border-top: 1px solid #e5e7eb;">
    <p style="color: #6b7280; font-size: 12px; margin: 0; font-family: Arial, sans-serif;">
      This email was sent by MB Pure. For support, contact us at ${process.env.EMAIL_USER || 'support@mbpure.com'}
    </p>
    <p style="color: #9ca3af; font-size: 11px; margin: 8px 0 0; font-family: Arial, sans-serif;">
      MB Pure &copy; ${new Date().getFullYear()} - Pure Natural Products
    </p>
  </div>
`;

const buildItemsTable = (items) => {
  const rows = items.map((item) => `
    <tr>
      <td style="padding: 12px; border-bottom: 1px solid #f0f0f0; font-family: Arial, sans-serif; font-size: 14px; color: #374151;">
        ${item.productName || item.name}
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #f0f0f0; text-align: center; font-family: Arial, sans-serif; font-size: 14px; color: #374151;">
        ${item.quantity}
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #f0f0f0; text-align: right; font-family: Arial, sans-serif; font-size: 14px; color: #374151;">
        Rs. ${parseFloat(item.price).toFixed(2)}
      </td>
      <td style="padding: 12px; border-bottom: 1px solid #f0f0f0; text-align: right; font-family: Arial, sans-serif; font-size: 14px; font-weight: bold; color: #1f2937;">
        Rs. ${parseFloat(item.total || (item.price * item.quantity)).toFixed(2)}
      </td>
    </tr>
  `).join('');

  return `
    <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
      <thead>
        <tr style="background: #f3f4f6;">
          <th style="padding: 12px; text-align: left; font-family: Arial, sans-serif; font-size: 13px; color: #6b7280; font-weight: 600;">Product</th>
          <th style="padding: 12px; text-align: center; font-family: Arial, sans-serif; font-size: 13px; color: #6b7280; font-weight: 600;">Qty</th>
          <th style="padding: 12px; text-align: right; font-family: Arial, sans-serif; font-size: 13px; color: #6b7280; font-weight: 600;">Price</th>
          <th style="padding: 12px; text-align: right; font-family: Arial, sans-serif; font-size: 13px; color: #6b7280; font-weight: 600;">Total</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>
  `;
};

const sendOrderConfirmation = async (order) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn('[Email] Email credentials not configured, skipping order confirmation email');
    return;
  }

  if (!order.customerEmail) {
    console.warn('[Email] No customer email, skipping order confirmation email');
    return;
  }

  try {
    const transporter = createTransporter();
    const address = order.shippingAddress || {};
    const items = order.items || [];

    const html = `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
      <body style="margin: 0; padding: 20px; background: #f3f4f6; font-family: Arial, sans-serif;">
        <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
          ${buildEmailHeader()}
          <div style="padding: 30px 24px;">
            <h2 style="color: #1f2937; margin: 0 0 8px; font-size: 22px;">Order Confirmed!</h2>
            <p style="color: #6b7280; margin: 0 0 24px; font-size: 14px;">
              Hi ${order.customerName}, thank you for your order. We've received it and will start processing soon.
            </p>

            <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 8px; padding: 16px; margin-bottom: 24px;">
              <p style="margin: 0; font-size: 13px; color: #166534;"><strong>Order Number:</strong> ${order.orderNumber}</p>
              <p style="margin: 6px 0 0; font-size: 13px; color: #166534;"><strong>Payment Method:</strong> ${order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online Payment'}</p>
              <p style="margin: 6px 0 0; font-size: 13px; color: #166534;"><strong>Payment Status:</strong> ${order.paymentStatus}</p>
            </div>

            <h3 style="color: #374151; font-size: 16px; margin: 0 0 12px;">Order Summary</h3>
            ${buildItemsTable(items)}

            <div style="border-top: 2px solid #e5e7eb; padding-top: 16px; margin-top: 8px;">
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-size: 14px; color: #6b7280;">Subtotal</span>
                <span style="font-size: 14px; color: #374151;">Rs. ${parseFloat(order.subtotal || 0).toFixed(2)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-size: 14px; color: #6b7280;">Shipping</span>
                <span style="font-size: 14px; color: #374151;">Rs. ${parseFloat(order.shippingCost || 0).toFixed(2)}</span>
              </div>
              ${parseFloat(order.discount || 0) > 0 ? `
              <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
                <span style="font-size: 14px; color: #6b7280;">Discount</span>
                <span style="font-size: 14px; color: #10b981;">- Rs. ${parseFloat(order.discount).toFixed(2)}</span>
              </div>` : ''}
              <div style="display: flex; justify-content: space-between; padding-top: 12px; border-top: 1px solid #e5e7eb;">
                <span style="font-size: 16px; font-weight: bold; color: #1f2937;">Total</span>
                <span style="font-size: 16px; font-weight: bold; color: #2d6a4f;">Rs. ${parseFloat(order.totalAmount || 0).toFixed(2)}</span>
              </div>
            </div>

            <div style="margin-top: 24px; padding: 16px; background: #f9fafb; border-radius: 8px;">
              <h4 style="margin: 0 0 10px; font-size: 15px; color: #374151;">Delivery Address</h4>
              <p style="margin: 0; font-size: 14px; color: #6b7280; line-height: 1.6;">
                ${order.customerName}<br>
                ${address.street || ''}<br>
                ${address.city || ''}, ${address.state || ''} - ${address.pincode || ''}<br>
                ${address.country || 'India'}
              </p>
            </div>

            <p style="margin: 24px 0 0; font-size: 14px; color: #6b7280;">
              You can track your order using order number <strong>${order.orderNumber}</strong> on our website.
            </p>
          </div>
          ${buildEmailFooter()}
        </div>
      </body>
      </html>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || `MB Pure <${process.env.EMAIL_USER}>`,
      to: order.customerEmail,
      subject: `Order Confirmed - ${order.orderNumber} | MB Pure`,
      html
    });

    console.log(`[Email] Order confirmation sent to ${order.customerEmail}`);
  } catch (err) {
    console.error('[Email] Failed to send order confirmation:', err.message);
  }
};

const sendOrderStatusUpdate = async (order) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn('[Email] Email credentials not configured, skipping status update email');
    return;
  }

  if (!order.customerEmail) {
    return;
  }

  try {
    const transporter = createTransporter();
    const statusLabel = orderStatusLabels[order.orderStatus] || order.orderStatus;
    const statusColor = orderStatusColors[order.orderStatus] || '#6b7280';

    const html = `
      <!DOCTYPE html>
      <html>
      <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
      <body style="margin: 0; padding: 20px; background: #f3f4f6; font-family: Arial, sans-serif;">
        <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
          ${buildEmailHeader()}
          <div style="padding: 30px 24px;">
            <h2 style="color: #1f2937; margin: 0 0 8px; font-size: 22px;">Order Status Update</h2>
            <p style="color: #6b7280; margin: 0 0 24px; font-size: 14px;">
              Hi ${order.customerName}, your order status has been updated.
            </p>

            <div style="text-align: center; padding: 24px; border-radius: 8px; background: #f9fafb; margin-bottom: 24px;">
              <p style="margin: 0 0 8px; font-size: 13px; color: #6b7280;">Order Number</p>
              <p style="margin: 0 0 16px; font-size: 18px; font-weight: bold; color: #1f2937;">${order.orderNumber}</p>
              <span style="display: inline-block; padding: 8px 24px; border-radius: 999px; background: ${statusColor}; color: #ffffff; font-size: 15px; font-weight: 600;">
                ${statusLabel}
              </span>
            </div>

            ${order.orderStatus === 'shipped' ? `
            <div style="padding: 16px; background: #eff6ff; border-radius: 8px; margin-bottom: 20px;">
              <p style="margin: 0; font-size: 14px; color: #1e40af;">
                Your order is on its way! Expected delivery within 2-5 business days.
              </p>
            </div>` : ''}

            ${order.orderStatus === 'delivered' ? `
            <div style="padding: 16px; background: #f0fdf4; border-radius: 8px; margin-bottom: 20px;">
              <p style="margin: 0; font-size: 14px; color: #166534;">
                Your order has been delivered. We hope you enjoy your MB Pure products!
              </p>
            </div>` : ''}

            ${order.orderStatus === 'cancelled' ? `
            <div style="padding: 16px; background: #fef2f2; border-radius: 8px; margin-bottom: 20px;">
              <p style="margin: 0; font-size: 14px; color: #991b1b;">
                Your order has been cancelled. If you have any questions, please contact our support team.
              </p>
            </div>` : ''}

            <p style="margin: 16px 0 0; font-size: 14px; color: #6b7280;">
              Track your order using order number <strong>${order.orderNumber}</strong> on our website.
            </p>
          </div>
          ${buildEmailFooter()}
        </div>
      </body>
      </html>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM || `MB Pure <${process.env.EMAIL_USER}>`,
      to: order.customerEmail,
      subject: `Order Update: ${statusLabel} - ${order.orderNumber} | MB Pure`,
      html
    });

    console.log(`[Email] Status update email sent to ${order.customerEmail}`);
  } catch (err) {
    console.error('[Email] Failed to send status update email:', err.message);
  }
};

module.exports = { sendOrderConfirmation, sendOrderStatusUpdate };
