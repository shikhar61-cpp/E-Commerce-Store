const express = require('express');
const db = require('../database');

const router = express.Router();

// GET /api/products — All products (with optional search & category)
router.get('/', (req, res) => {
  try {
    const { search, category } = req.query;
    const products = db.products.getAll(search, category);
    res.json(products);
  } catch (err) {
    console.error('Get products error:', err);
    res.status(500).json({ error: 'Failed to fetch products.' });
  }
});

// GET /api/products/categories — All unique categories
router.get('/categories', (req, res) => {
  try {
    res.json(db.products.getCategories());
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch categories.' });
  }
});

// GET /api/products/:id — Single product
router.get('/:id', (req, res) => {
  try {
    const product = db.products.getById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }
    res.json(product);
  } catch (err) {
    console.error('Get product error:', err);
    res.status(500).json({ error: 'Failed to fetch product.' });
  }
});

module.exports = router;
