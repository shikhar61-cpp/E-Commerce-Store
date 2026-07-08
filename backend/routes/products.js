const express = require('express');
const db = require('../database');

const router = express.Router();

// get all products, supports search and category query params
router.get('/', (req, res) => {
  try {
    const { search, category } = req.query;
    const products = db.products.getAll(search, category);
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not fetch products.' });
  }
});

router.get('/categories', (req, res) => {
  try {
    res.json(db.products.getCategories());
  } catch (err) {
    res.status(500).json({ error: 'Could not fetch categories.' });
  }
});

router.get('/:id', (req, res) => {
  try {
    const product = db.products.getById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found.' });
    }
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Could not fetch product.' });
  }
});

module.exports = router;
