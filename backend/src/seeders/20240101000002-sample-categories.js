'use strict';

const { v4: uuidv4 } = require('uuid');

const categories = [
  {
    id: uuidv4(),
    name: 'Ground Spices',
    slug: 'ground-spices',
    description: 'Finest quality ground spices sourced from the best farms across India. Perfect for everyday cooking.',
    imageUrl: null,
    isActive: true,
    displayOrder: 1,
    metaTitle: 'Ground Spices - MB Pure',
    metaDescription: 'Buy pure ground spices online. Turmeric, chilli, coriander and more.',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: uuidv4(),
    name: 'Whole Spices',
    slug: 'whole-spices',
    description: 'Aromatic whole spices for authentic flavor. From cloves to cardamom, hand-selected for purity.',
    imageUrl: null,
    isActive: true,
    displayOrder: 2,
    metaTitle: 'Whole Spices - MB Pure',
    metaDescription: 'Premium whole spices - cardamom, cloves, cinnamon, black pepper and more.',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: uuidv4(),
    name: 'Dry Fruits & Nuts',
    slug: 'dry-fruits-nuts',
    description: 'Premium quality dry fruits and nuts - almonds, cashews, raisins, and more. Rich in nutrients.',
    imageUrl: null,
    isActive: true,
    displayOrder: 3,
    metaTitle: 'Dry Fruits & Nuts - MB Pure',
    metaDescription: 'Shop premium dry fruits and nuts online. Almonds, cashews, walnuts and more.',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: uuidv4(),
    name: 'FMCG Packaged Goods',
    slug: 'fmcg-packaged-goods',
    description: 'Everyday FMCG essentials - oils, flours, pulses, rice, and more packaged for freshness.',
    imageUrl: null,
    isActive: true,
    displayOrder: 4,
    metaTitle: 'FMCG Packaged Goods - MB Pure',
    metaDescription: 'Shop FMCG essentials - oils, flour, pulses, rice and grocery items.',
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

module.exports = {
  up: async (queryInterface) => {
    for (const cat of categories) {
      const existing = await queryInterface.rawSelect('categories', { where: { slug: cat.slug } }, ['id']);
      if (!existing) {
        await queryInterface.bulkInsert('categories', [cat]);
      }
    }
    console.log('Sample categories seeded');
  },

  down: async (queryInterface) => {
    const slugs = categories.map((c) => c.slug);
    await queryInterface.bulkDelete('categories', { slug: slugs });
  }
};
