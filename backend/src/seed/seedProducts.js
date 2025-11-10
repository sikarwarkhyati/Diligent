require('dotenv').config();

const connectDb = require('../config/db');
const Category = require('../models/Category');
const Product = require('../models/Product');
const categoriesSeed = require('./categories.json');
const productsSeed = require('./products.json');

const seedProducts = async () => {
  try {
    await connectDb();

    await Promise.all([Product.deleteMany(), Category.deleteMany()]);

    const categories = await Category.insertMany(categoriesSeed);
    const categoryMap = categories.reduce((map, category) => {
      map[category.slug] = category._id;
      return map;
    }, {});

    const normalizedProducts = productsSeed.map((product) => {
      const { categorySlug, ...productData } = product;
      const categoryId = categoryMap[categorySlug];

      if (!categoryId) {
        throw new Error(`Missing category for slug: ${categorySlug}`);
      }

      return {
        ...productData,
        category: categoryId
      };
    });

    await Product.insertMany(normalizedProducts);

    console.log('Database seeded with categories and products');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedProducts();
