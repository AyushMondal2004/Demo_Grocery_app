const express = require('express');
const router = express.Router();
const store = require('../store');

// GET /api/cart - Get current cart
router.get('/', (req, res) => {
  const cart = store.getCart();
  res.json({ success: true, data: cart });
});

// POST /api/cart/items - Add item to cart
router.post('/items', (req, res) => {
  try {
    const { productId, quantity } = req.body;
    if (!productId) {
      return res.status(400).json({ success: false, error: 'productId is required' });
    }
    const cart = store.addToCart(productId, quantity || 1);
    res.json({ success: true, data: cart, message: 'Item added to cart' });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// PUT /api/cart/items/:productId - Update item quantity
router.put('/items/:productId', (req, res) => {
  try {
    const { quantity } = req.body;
    if (quantity === undefined) {
      return res.status(400).json({ success: false, error: 'quantity is required' });
    }
    const cart = store.updateCartItem(req.params.productId, quantity);
    res.json({ success: true, data: cart, message: 'Cart updated' });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// DELETE /api/cart/items/:productId - Remove item from cart
router.delete('/items/:productId', (req, res) => {
  try {
    const cart = store.removeFromCart(req.params.productId);
    res.json({ success: true, data: cart, message: 'Item removed from cart' });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// DELETE /api/cart - Clear cart
router.delete('/', (req, res) => {
  const cart = store.clearCart();
  res.json({ success: true, data: cart, message: 'Cart cleared' });
});

module.exports = router;
