const express = require('express');
const db = require('../database');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// POST /api/orders — Place a new order (auth required)
router.post('/', authMiddleware, (req, res) => {
  try {
    const { items } = req.body; // [{ product_id, quantity }]
    const userId = req.user.id;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty.' });
    }

    // Validate products and calculate total
    let totalAmount = 0;
    const validatedItems = [];

    for (const item of items) {
      const product = db.products.getById(item.product_id);
      if (!product) {
        return res.status(404).json({ error: `Product ${item.product_id} not found.` });
      }
      if (product.stock < item.quantity) {
        return res.status(400).json({ error: `Not enough stock for ${product.name}.` });
      }
      totalAmount += product.price * item.quantity;
      validatedItems.push({ product_id: product.id, quantity: item.quantity, price: product.price });
    }

    // Create order
    const order = db.orders.create(userId, totalAmount, validatedItems);

    res.status(201).json({
      message: 'Order placed successfully!',
      order_id: order.id,
      total_amount: totalAmount
    });
  } catch (err) {
    console.error('Place order error:', err);
    res.status(500).json({ error: 'Failed to place order.' });
  }
});

// GET /api/orders/my — Get current user's orders (auth required)
router.get('/my', authMiddleware, (req, res) => {
  try {
    const orders = db.orders.getByUser(req.user.id);
    res.json(orders);
  } catch (err) {
    console.error('Get orders error:', err);
    res.status(500).json({ error: 'Failed to fetch orders.' });
  }
});

// GET /api/orders/:id — Get specific order details (auth required)
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const order = db.orders.getById(req.params.id, req.user.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found.' });
    }
    res.json(order);
  } catch (err) {
    console.error('Get order error:', err);
    res.status(500).json({ error: 'Failed to fetch order details.' });
  }
});

module.exports = router;
