const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User, Order } = require('../../models');
const { Op } = require('sequelize');

// In-memory OTP store: { phone: { otp, expiry, attempts } }
const otpStore = new Map();

const OTP_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes
const MAX_OTP_ATTEMPTS = 3;

const generateOtp = () => {
  return String(Math.floor(100000 + Math.random() * 900000));
};

const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

const loginService = async ({ email, password }) => {
  // Use withPassword scope to get passwordHash
  const user = await User.scope('withPassword').findOne({ where: { email } });

  if (!user) {
    throw Object.assign(new Error('Invalid email or password'), { status: 401 });
  }

  if (!user.isActive) {
    throw Object.assign(new Error('Account is deactivated'), { status: 403 });
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw Object.assign(new Error('Invalid email or password'), { status: 401 });
  }

  const token = generateToken(user);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
};

const sendOtpService = async ({ phone }) => {
  // Clean existing OTP if any
  const existing = otpStore.get(phone);
  if (existing && Date.now() < existing.expiry - (OTP_EXPIRY_MS - 60000)) {
    // OTP was sent less than 9 minutes ago, prevent spam
    const waitSeconds = Math.ceil((existing.expiry - (OTP_EXPIRY_MS - 60000) - Date.now()) / 1000);
    throw Object.assign(
      new Error(`Please wait ${waitSeconds} seconds before requesting a new OTP`),
      { status: 429 }
    );
  }

  const otp = generateOtp();
  otpStore.set(phone, {
    otp,
    expiry: Date.now() + OTP_EXPIRY_MS,
    attempts: 0
  });

  // Clean up expired OTPs periodically
  if (otpStore.size > 1000) {
    const now = Date.now();
    for (const [key, val] of otpStore.entries()) {
      if (val.expiry < now) otpStore.delete(key);
    }
  }

  return { otp, phone }; // otp returned for SMS service to send
};

const verifyOtpService = async ({ phone, otp }) => {
  const record = otpStore.get(phone);

  if (!record) {
    throw Object.assign(new Error('OTP not found. Please request a new OTP'), { status: 400 });
  }

  if (Date.now() > record.expiry) {
    otpStore.delete(phone);
    throw Object.assign(new Error('OTP has expired. Please request a new OTP'), { status: 400 });
  }

  if (record.attempts >= MAX_OTP_ATTEMPTS) {
    otpStore.delete(phone);
    throw Object.assign(new Error('Too many invalid attempts. Please request a new OTP'), { status: 429 });
  }

  if (record.otp !== String(otp)) {
    record.attempts += 1;
    otpStore.set(phone, record);
    const remaining = MAX_OTP_ATTEMPTS - record.attempts;
    throw Object.assign(
      new Error(`Invalid OTP. ${remaining} attempt(s) remaining`),
      { status: 400 }
    );
  }

  // OTP verified - clean up
  otpStore.delete(phone);

  // Fetch customer's orders by phone
  const orders = await Order.findAll({
    where: { customerPhone: { [Op.like]: `%${phone.slice(-10)}%` } },
    order: [['createdAt', 'DESC']],
    limit: 20
  });

  return { phone, orders };
};

const getMeService = async (userId) => {
  const user = await User.findByPk(userId);
  if (!user) {
    throw Object.assign(new Error('User not found'), { status: 404 });
  }
  return user;
};

const changePasswordService = async (userId, { currentPassword, newPassword }) => {
  const user = await User.scope('withPassword').findByPk(userId);
  if (!user) {
    throw Object.assign(new Error('User not found'), { status: 404 });
  }

  const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
  if (!isMatch) {
    throw Object.assign(new Error('Current password is incorrect'), { status: 400 });
  }

  if (newPassword.length < 8) {
    throw Object.assign(new Error('New password must be at least 8 characters'), { status: 400 });
  }

  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(newPassword, salt);

  await user.update({ passwordHash });

  return { message: 'Password changed successfully' };
};

module.exports = {
  loginService,
  sendOtpService,
  verifyOtpService,
  getMeService,
  changePasswordService
};
