const express = require('express');
const mongoose = require('mongoose');

const Product = require('../models/Product');
const Category = require('../models/Category');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const filters = {};
    const { category, search } = req.query;

    if (category) {
      const categoryDoc = await Category.findOne({ slug: category.toLowerCase() });

      if (!categoryDoc) {
        return res.json([]);
      }

      filters.category = categoryDoc._id;
    }

    if (search) {
      const regex = new RegExp(search, 'i');
      filters.$or = [{ title: regex }, { shortDescription: regex }];
    }

    const products = await Product.find(filters)
      .populate('category', 'name slug')
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    next(error);
  }
});

router.get('/:slugOrId', async (req, res, next) => {
  try {
    const { slugOrId } = req.params;
    let product;

    if (mongoose.Types.ObjectId.isValid(slugOrId)) {
      product = await Product.findById(slugOrId).populate('category', 'name slug');
    }

    if (!product) {
      product = await Product.findOne({ slug: slugOrId.toLowerCase() }).populate('category', 'name slug');
    }

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
