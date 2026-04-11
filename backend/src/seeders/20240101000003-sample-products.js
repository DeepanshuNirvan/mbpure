'use strict';

const { v4: uuidv4 } = require('uuid');

module.exports = {
  up: async (queryInterface) => {
    // Fetch category IDs
    const categories = await queryInterface.sequelize.query(
      'SELECT id, slug FROM categories WHERE slug IN (:slugs)',
      {
        replacements: { slugs: ['ground-spices', 'whole-spices', 'dry-fruits-nuts', 'fmcg-packaged-goods'] },
        type: queryInterface.sequelize.QueryTypes.SELECT
      }
    );

    const catMap = {};
    categories.forEach((c) => { catMap[c.slug] = c.id; });

    const groundSpicesId = catMap['ground-spices'];
    const wholeSpicesId = catMap['whole-spices'];
    const dryFruitsId = catMap['dry-fruits-nuts'];
    const fmcgId = catMap['fmcg-packaged-goods'];

    const products = [
      {
        id: uuidv4(),
        name: 'Pure Turmeric Powder',
        slug: 'pure-turmeric-powder',
        description: 'Premium quality turmeric powder sourced from the finest turmeric farms in Erode, Tamil Nadu. Rich in curcumin, our turmeric is carefully processed to preserve its natural color and aroma. Free from artificial colors and additives.',
        shortDescription: 'Pure turmeric powder with high curcumin content. No artificial colors.',
        price: 120.00, comparePrice: 150.00, sku: 'MBP-TUR-100G', stock: 100,
        categoryId: groundSpicesId,
        images: JSON.stringify([]),
        tags: '{turmeric,spices,organic,ground-spices}',
        isActive: true, isFeatured: true, isBestSeller: true, isNew: false,
        weight: 100, unit: 'g',
        nutritionalInfo: JSON.stringify({ servingSize: '5g', calories: 24, fat: '0.7g', carbohydrates: '4.4g', protein: '0.5g', fiber: '1.4g' }),
        metaTitle: 'Pure Turmeric Powder 100g - MB Pure',
        metaDescription: 'Buy pure turmeric powder online. High curcumin content, no artificial colors.',
        viewCount: 45, customBadge: 'Bestseller', badgeColor: 'gold',
        createdAt: new Date(), updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Red Chilli Powder',
        slug: 'red-chilli-powder',
        description: 'Vibrant red chilli powder made from Kashmiri and Byadagi chillis. Provides brilliant color and moderate heat to your dishes. Stone-ground for maximum freshness.',
        shortDescription: 'Vibrant red chilli powder from Kashmiri and Byadagi chillis.',
        price: 110.00, comparePrice: 140.00, sku: 'MBP-RCP-100G', stock: 80,
        categoryId: groundSpicesId,
        images: JSON.stringify([]),
        tags: '{chilli,red-chilli,spices,ground-spices}',
        isActive: true, isFeatured: true, isBestSeller: false, isNew: false,
        weight: 100, unit: 'g',
        nutritionalInfo: JSON.stringify({ servingSize: '5g', calories: 18, fat: '1g', carbohydrates: '3.2g', protein: '0.8g' }),
        metaTitle: 'Red Chilli Powder 100g - MB Pure',
        metaDescription: 'Premium red chilli powder for vibrant color and moderate heat.',
        viewCount: 30, customBadge: null, badgeColor: 'red',
        createdAt: new Date(), updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Coriander Powder',
        slug: 'coriander-powder',
        description: 'Freshly ground coriander powder with a warm, citrusy aroma. Made from premium quality coriander seeds. Essential for Indian cooking.',
        shortDescription: 'Freshly ground coriander powder with warm, citrusy aroma.',
        price: 95.00, comparePrice: 120.00, sku: 'MBP-COR-100G', stock: 90,
        categoryId: groundSpicesId,
        images: JSON.stringify([]),
        tags: '{coriander,spices,ground-spices}',
        isActive: true, isFeatured: false, isBestSeller: true, isNew: false,
        weight: 100, unit: 'g',
        nutritionalInfo: JSON.stringify({}),
        metaTitle: 'Coriander Powder 100g - MB Pure',
        metaDescription: 'Fresh coriander powder for authentic Indian cooking.',
        viewCount: 22, customBadge: null, badgeColor: 'gold',
        createdAt: new Date(), updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Green Cardamom',
        slug: 'green-cardamom',
        description: 'Premium green cardamom pods from the lush cardamom hills of Kerala. Intensely aromatic with a sweet, spicy flavor. Perfect for chai, desserts, and biryanis.',
        shortDescription: 'Premium green cardamom from Kerala cardamom hills.',
        price: 350.00, comparePrice: 420.00, sku: 'MBP-CARD-50G', stock: 60,
        categoryId: wholeSpicesId,
        images: JSON.stringify([]),
        tags: '{cardamom,whole-spices,elaichi}',
        isActive: true, isFeatured: true, isBestSeller: true, isNew: false,
        weight: 50, unit: 'g',
        nutritionalInfo: JSON.stringify({ servingSize: '2g', calories: 6, fat: '0.1g', carbohydrates: '1.3g', protein: '0.2g' }),
        metaTitle: 'Green Cardamom 50g - MB Pure',
        metaDescription: 'Buy premium green cardamom online. Kerala origin, intensely aromatic.',
        viewCount: 55, customBadge: 'Premium', badgeColor: 'gold',
        createdAt: new Date(), updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Cloves',
        slug: 'cloves',
        description: 'Aromatic cloves handpicked from the finest clove plantations. Rich in eugenol, these cloves are perfect for biryani, masala chai, and traditional Indian cuisine.',
        shortDescription: 'Aromatic whole cloves for biryani and masala chai.',
        price: 280.00, comparePrice: 330.00, sku: 'MBP-CLV-50G', stock: 55,
        categoryId: wholeSpicesId,
        images: JSON.stringify([]),
        tags: '{cloves,whole-spices,laung}',
        isActive: true, isFeatured: false, isBestSeller: false, isNew: true,
        weight: 50, unit: 'g',
        nutritionalInfo: JSON.stringify({}),
        metaTitle: 'Whole Cloves 50g - MB Pure',
        metaDescription: 'Premium aromatic whole cloves for authentic Indian cooking.',
        viewCount: 18, customBadge: 'New', badgeColor: 'green',
        createdAt: new Date(), updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Premium Cashews',
        slug: 'premium-cashews',
        description: 'Large, premium quality W240 grade cashews from Goa. Crunchy, buttery taste with no artificial preservatives. Rich in healthy fats, protein, and minerals.',
        shortDescription: 'W240 grade premium cashews from Goa. No preservatives.',
        price: 650.00, comparePrice: 780.00, sku: 'MBP-CASH-250G', stock: 40,
        categoryId: dryFruitsId,
        images: JSON.stringify([]),
        tags: '{cashews,dry-fruits,nuts,kaju}',
        isActive: true, isFeatured: true, isBestSeller: true, isNew: false,
        weight: 250, unit: 'g',
        nutritionalInfo: JSON.stringify({ servingSize: '30g', calories: 163, fat: '13g', carbohydrates: '9g', protein: '5g', fiber: '1g' }),
        metaTitle: 'Premium Cashews 250g - MB Pure',
        metaDescription: 'Buy W240 grade premium cashews online. Fresh and crunchy.',
        viewCount: 72, customBadge: 'Hot Offer', badgeColor: 'red',
        createdAt: new Date(), updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Almonds',
        slug: 'almonds',
        description: 'California-grade whole almonds with a crisp texture and rich flavor. Excellent source of vitamin E, magnesium, and healthy fats. Perfect for snacking and cooking.',
        shortDescription: 'California-grade whole almonds. Rich in Vitamin E and healthy fats.',
        price: 580.00, comparePrice: 680.00, sku: 'MBP-ALM-250G', stock: 50,
        categoryId: dryFruitsId,
        images: JSON.stringify([]),
        tags: '{almonds,dry-fruits,nuts,badam}',
        isActive: true, isFeatured: true, isBestSeller: false, isNew: false,
        weight: 250, unit: 'g',
        nutritionalInfo: JSON.stringify({ servingSize: '30g', calories: 173, fat: '15g', carbohydrates: '6g', protein: '6g', fiber: '3g', vitaminE: '7.7mg' }),
        metaTitle: 'Almonds 250g - MB Pure',
        metaDescription: 'Buy premium California almonds online. Great for health and snacking.',
        viewCount: 60, customBadge: null, badgeColor: 'gold',
        createdAt: new Date(), updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Cold Pressed Coconut Oil',
        slug: 'cold-pressed-coconut-oil',
        description: 'Pure cold-pressed virgin coconut oil extracted without heat to preserve nutrients. Ideal for cooking, hair care, and skin care. No added chemicals or preservatives.',
        shortDescription: 'Cold-pressed virgin coconut oil. Pure, unrefined, no preservatives.',
        price: 320.00, comparePrice: 380.00, sku: 'MBP-CCO-500ML', stock: 70,
        categoryId: fmcgId,
        images: JSON.stringify([]),
        tags: '{coconut-oil,oil,cold-pressed,fmcg}',
        isActive: true, isFeatured: false, isBestSeller: true, isNew: false,
        weight: 500, unit: 'ml',
        nutritionalInfo: JSON.stringify({ servingSize: '14ml', calories: 120, fat: '14g', saturatedFat: '12g', carbohydrates: '0g', protein: '0g' }),
        metaTitle: 'Cold Pressed Coconut Oil 500ml - MB Pure',
        metaDescription: 'Buy cold-pressed virgin coconut oil online. Pure and unrefined.',
        viewCount: 48, customBadge: null, badgeColor: 'green',
        createdAt: new Date(), updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Garam Masala',
        slug: 'garam-masala',
        description: 'Authentic blend of aromatic whole spices ground fresh to create the perfect garam masala. Our secret recipe combines 12 spices for depth and complexity.',
        shortDescription: 'Authentic 12-spice garam masala blend. Ground fresh for maximum aroma.',
        price: 165.00, comparePrice: 200.00, sku: 'MBP-GM-100G', stock: 85,
        categoryId: groundSpicesId,
        images: JSON.stringify([]),
        tags: '{garam-masala,spice-blend,spices}',
        isActive: true, isFeatured: true, isBestSeller: false, isNew: true,
        weight: 100, unit: 'g',
        nutritionalInfo: JSON.stringify({}),
        metaTitle: 'Garam Masala 100g - MB Pure',
        metaDescription: 'Authentic 12-spice garam masala blend for rich, aromatic dishes.',
        viewCount: 35, customBadge: 'New', badgeColor: 'orange',
        createdAt: new Date(), updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Black Pepper',
        slug: 'black-pepper',
        description: 'Tellicherry black pepper - the finest grade of black pepper from Malabar coast. Bold, pungent flavor with complex aromatics. Perfect for seasoning and spice blends.',
        shortDescription: 'Tellicherry grade Malabar black pepper. Bold and pungent.',
        price: 220.00, comparePrice: 270.00, sku: 'MBP-BP-100G', stock: 65,
        categoryId: wholeSpicesId,
        images: JSON.stringify([]),
        tags: '{black-pepper,whole-spices,kali-mirch}',
        isActive: true, isFeatured: false, isBestSeller: true, isNew: false,
        weight: 100, unit: 'g',
        nutritionalInfo: JSON.stringify({}),
        metaTitle: 'Black Pepper 100g - MB Pure',
        metaDescription: 'Buy Tellicherry grade black pepper online. Premium Malabar origin.',
        viewCount: 40, customBadge: null, badgeColor: 'gold',
        createdAt: new Date(), updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Walnuts',
        slug: 'walnuts',
        description: 'Premium California walnuts with a rich, earthy flavor. Excellent source of omega-3 fatty acids and antioxidants. Perfect for baking, salads, and snacking.',
        shortDescription: 'California walnuts rich in omega-3 fatty acids.',
        price: 520.00, comparePrice: 620.00, sku: 'MBP-WNT-250G', stock: 35,
        categoryId: dryFruitsId,
        images: JSON.stringify([]),
        tags: '{walnuts,dry-fruits,nuts,akhrot}',
        isActive: true, isFeatured: false, isBestSeller: false, isNew: true,
        weight: 250, unit: 'g',
        nutritionalInfo: JSON.stringify({ servingSize: '30g', calories: 196, fat: '19.6g', carbohydrates: '3.9g', protein: '4.5g', fiber: '2g', omega3: '2.7g' }),
        metaTitle: 'Walnuts 250g - MB Pure',
        metaDescription: 'Buy premium California walnuts online. Rich in omega-3 fatty acids.',
        viewCount: 25, customBadge: 'New', badgeColor: 'green',
        createdAt: new Date(), updatedAt: new Date()
      },
      {
        id: uuidv4(),
        name: 'Cumin Seeds',
        slug: 'cumin-seeds',
        description: 'Bold, earthy cumin seeds from Rajasthan. These jeera seeds carry a distinctive warm flavor essential to Indian cuisine. Perfect for tadka and tempering.',
        shortDescription: 'Bold Rajasthani cumin seeds for authentic tadka.',
        price: 85.00, comparePrice: 110.00, sku: 'MBP-CUM-100G', stock: 120,
        categoryId: wholeSpicesId,
        images: JSON.stringify([]),
        tags: '{cumin,jeera,whole-spices}',
        isActive: true, isFeatured: false, isBestSeller: true, isNew: false,
        weight: 100, unit: 'g',
        nutritionalInfo: JSON.stringify({}),
        metaTitle: 'Cumin Seeds 100g - MB Pure',
        metaDescription: 'Buy premium cumin seeds online. Rajasthani origin, bold flavor.',
        viewCount: 55, customBadge: null, badgeColor: 'gold',
        createdAt: new Date(), updatedAt: new Date()
      }
    ];

    for (const product of products) {
      const existing = await queryInterface.rawSelect('products', { where: { slug: product.slug } }, ['id']);
      if (!existing) {
        await queryInterface.bulkInsert('products', [product]);
      }
    }

    console.log('Sample products seeded');
  },

  down: async (queryInterface) => {
    const slugs = [
      'pure-turmeric-powder', 'red-chilli-powder', 'coriander-powder',
      'green-cardamom', 'cloves', 'premium-cashews', 'almonds',
      'cold-pressed-coconut-oil', 'garam-masala', 'black-pepper',
      'walnuts', 'cumin-seeds'
    ];
    await queryInterface.bulkDelete('products', { slug: slugs });
  }
};
