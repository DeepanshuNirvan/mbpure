const axios = require('axios');

const orderStatusMessages = {
  pending: 'received and is pending confirmation',
  confirmed: 'has been confirmed',
  processing: 'is being processed',
  shipped: 'has been shipped and is on the way',
  delivered: 'has been delivered successfully',
  cancelled: 'has been cancelled'
};

const sendOrderSMS = async (phone, orderNumber, status) => {
  const apiKey = process.env.SMS_API_KEY;

  if (!apiKey) {
    console.warn('[SMS] Fast2SMS API key not configured, skipping SMS');
    return { success: false, reason: 'API key not configured' };
  }

  if (!phone) {
    console.warn('[SMS] No phone number provided, skipping SMS');
    return { success: false, reason: 'No phone number' };
  }

  // Clean phone number - remove country code and spaces
  const cleanPhone = phone.replace(/\D/g, '').replace(/^91/, '').slice(-10);

  if (cleanPhone.length !== 10) {
    console.warn(`[SMS] Invalid phone number: ${phone}`);
    return { success: false, reason: 'Invalid phone number' };
  }

  const statusMsg = orderStatusMessages[status] || `status updated to ${status}`;
  const message = `MB Pure: Your order ${orderNumber} ${statusMsg}. Track at mbpure.com. Thank you!`;

  try {
    const response = await axios.post(
      'https://www.fast2sms.com/dev/bulkV2',
      {
        route: 'q',
        message,
        language: 'english',
        flash: 0,
        numbers: cleanPhone
      },
      {
        headers: {
          authorization: apiKey,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      }
    );

    if (response.data && response.data.return) {
      console.log(`[SMS] Sent to ${cleanPhone} for order ${orderNumber}`);
      return { success: true, data: response.data };
    } else {
      console.warn(`[SMS] Failed for ${cleanPhone}:`, response.data);
      return { success: false, data: response.data };
    }
  } catch (err) {
    console.error(`[SMS] Error sending to ${cleanPhone}:`, err.message);
    return { success: false, reason: err.message };
  }
};

const sendOtpSMS = async (phone, otp) => {
  const apiKey = process.env.SMS_API_KEY;

  if (!apiKey) {
    console.warn('[SMS] Fast2SMS API key not configured, skipping OTP SMS');
    return { success: false, reason: 'API key not configured' };
  }

  const cleanPhone = phone.replace(/\D/g, '').replace(/^91/, '').slice(-10);

  if (cleanPhone.length !== 10) {
    return { success: false, reason: 'Invalid phone number' };
  }

  const message = `Your MB Pure OTP is ${otp}. Valid for 10 minutes. Do not share this OTP with anyone.`;

  try {
    const response = await axios.post(
      'https://www.fast2sms.com/dev/bulkV2',
      {
        route: 'q',
        message,
        language: 'english',
        flash: 0,
        numbers: cleanPhone
      },
      {
        headers: {
          authorization: apiKey,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      }
    );

    if (response.data && response.data.return) {
      console.log(`[SMS] OTP sent to ${cleanPhone}`);
      return { success: true };
    }
    return { success: false, data: response.data };
  } catch (err) {
    console.error(`[SMS] OTP error for ${cleanPhone}:`, err.message);
    return { success: false, reason: err.message };
  }
};

module.exports = { sendOrderSMS, sendOtpSMS };
