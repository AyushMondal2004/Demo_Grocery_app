const { v4: uuidv4 } = require('uuid');
const seedProducts = require('../data/products');

// In-memory data store
const store = {
  products: [...seedProducts],
  cart: {
    id: uuidv4(),
    items: [],
    updatedAt: new Date().toISOString()
  },
  orders: []
};

// ─── Product Operations ────────────────────────────────────
function getAllProducts({ category, search } = {}) {
  let results = [...store.products];

  if (category) {
    results = results.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    results = results.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  return results;
}

function getProductById(id) {
  return store.products.find(p => p.id === id) || null;
}

function getCategories() {
  const cats = [...new Set(store.products.map(p => p.category))];
  return cats.map(name => ({
    name,
    count: store.products.filter(p => p.category === name).length,
    icon: getCategoryIcon(name)
  }));
}

function getCategoryIcon(name) {
  const icons = {
    'Fruits': '🍎',
    'Vegetables': '🥦',
    'Dairy': '🧀',
    'Snacks': '🍿',
    'Beverages': '🥤',
    'Bakery': '🍞'
  };
  return icons[name] || '🛒';
}

// ─── Cart Operations ───────────────────────────────────────
function getCart() {
  // Enrich cart items with product data
  const enrichedItems = store.cart.items.map(item => {
    const product = getProductById(item.productId);
    if (!product) return null;
    const effectivePrice = product.discount > 0
      ? +(product.price * (1 - product.discount / 100)).toFixed(2)
      : product.price;
    return {
      ...item,
      product,
      effectivePrice,
      subtotal: +(effectivePrice * item.quantity).toFixed(2)
    };
  }).filter(Boolean);

  const total = +enrichedItems.reduce((sum, item) => sum + item.subtotal, 0).toFixed(2);
  const itemCount = enrichedItems.reduce((sum, item) => sum + item.quantity, 0);

  return {
    id: store.cart.id,
    items: enrichedItems,
    total,
    itemCount,
    updatedAt: store.cart.updatedAt
  };
}

function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);
  if (!product) throw new Error('Product not found');
  if (!product.inStock) throw new Error('Product is out of stock');

  const existing = store.cart.items.find(i => i.productId === productId);
  if (existing) {
    existing.quantity += quantity;
  } else {
    store.cart.items.push({
      productId,
      quantity,
      addedAt: new Date().toISOString()
    });
  }

  store.cart.updatedAt = new Date().toISOString();
  return getCart();
}

function updateCartItem(productId, quantity) {
  const item = store.cart.items.find(i => i.productId === productId);
  if (!item) throw new Error('Item not in cart');

  if (quantity <= 0) {
    return removeFromCart(productId);
  }

  item.quantity = quantity;
  store.cart.updatedAt = new Date().toISOString();
  return getCart();
}

function removeFromCart(productId) {
  store.cart.items = store.cart.items.filter(i => i.productId !== productId);
  store.cart.updatedAt = new Date().toISOString();
  return getCart();
}

function clearCart() {
  store.cart.items = [];
  store.cart.updatedAt = new Date().toISOString();
  return getCart();
}

// ─── Order Operations ──────────────────────────────────────
function placeOrder({ customerName, customerPhone, deliveryAddress }) {
  const cart = getCart();
  if (cart.items.length === 0) throw new Error('Cart is empty');

  const order = {
    id: 'ORD-' + uuidv4().slice(0, 8).toUpperCase(),
    items: cart.items.map(item => ({
      productId: item.productId,
      name: item.product.name,
      quantity: item.quantity,
      price: item.effectivePrice,
      subtotal: item.subtotal
    })),
    total: cart.total,
    itemCount: cart.itemCount,
    status: 'confirmed',
    customerName,
    customerPhone,
    deliveryAddress,
    createdAt: new Date().toISOString()
  };

  store.orders.unshift(order);
  clearCart();

  return order;
}

function getOrders() {
  return store.orders;
}

function getOrderById(id) {
  return store.orders.find(o => o.id === id) || null;
}

module.exports = {
  getAllProducts,
  getProductById,
  getCategories,
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  placeOrder,
  getOrders,
  getOrderById
};
