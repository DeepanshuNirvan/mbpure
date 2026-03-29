'use strict';

const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

module.exports = {
  up: async (queryInterface) => {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@mbpure.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123456';
    const adminName = process.env.ADMIN_NAME || 'MB Pure Admin';

    // Check if admin already exists
    const existing = await queryInterface.rawSelect(
      'users',
      { where: { email: adminEmail } },
      ['id']
    );

    if (existing) {
      console.log(`Admin user already exists: ${adminEmail}`);
      return;
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(adminPassword, salt);

    await queryInterface.bulkInsert('users', [
      {
        id: uuidv4(),
        name: adminName,
        email: adminEmail,
        phone: null,
        passwordHash,
        role: 'admin',
        isActive: true,
        resetToken: null,
        resetExpiry: null,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ]);

    console.log(`Admin user created: ${adminEmail}`);
  },

  down: async (queryInterface) => {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@mbpure.com';
    await queryInterface.bulkDelete('users', { email: adminEmail });
  }
};
