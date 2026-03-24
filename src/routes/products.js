const express = require('express');
const router = express.Router();
const store = require('../store');

// GET /api/products - List all products (with optional filters)
router.get('/', (req, res) => {
  const { category, search } = req.query;
  const products = store.getAllProducts({ category, search });
  res.json({ success: true, data: products, count: products.length });
});

// GET /api/products/:id - Get single product
router.get('/:id', (req, res) => {
  const product = store.getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, error: 'Product not found' });
  }
  res.json({ success: true, data: product });
});

// GET /api/categories - List all categories
router.get('/', (req, res) => {
  // This is mounted at /api/categories
  const categories = store.getCategories();
  res.json({ success: true, data: categories });
});

module.exports = router;
