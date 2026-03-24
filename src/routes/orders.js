const express = require('express');
const router = express.Router();
const store = require('../store');

// POST /api/orders - Place an order
router.post('/', (req, res) => {
  try {
    const { customerName, customerPhone, deliveryAddress } = req.body;

    if (!customerName || !customerPhone || !deliveryAddress) {
      return res.status(400).json({
        success: false,
        error: 'customerName, customerPhone, and deliveryAddress are required'
      });
    }

    const order = store.placeOrder({ customerName, customerPhone, deliveryAddress });
    res.status(201).json({ success: true, data: order, message: 'Order placed successfully!' });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// GET /api/orders - List all orders
router.get('/', (req, res) => {
  const orders = store.getOrders();
  res.json({ success: true, data: orders, count: orders.length });
});

// GET /api/orders/:id - Get order details
router.get('/:id', (req, res) => {
  const order = store.getOrderById(req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, error: 'Order not found' });
  }
  res.json({ success: true, data: order });
});

module.exports = router;
