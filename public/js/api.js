// ─── API Client ────────────────────────────────────────────
const API = {
  baseUrl: '/api',

  async request(endpoint, options = {}) {
    try {
      const res = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong');
      return data;
    } catch (err) {
      console.error('API Error:', err);
      throw err;
    }
  },

  // Products
  getProducts(params = {}) {
    const query = new URLSearchParams(params).toString();
    return this.request(`/products${query ? '?' + query : ''}`);
  },

  getProduct(id) {
    return this.request(`/products/${id}`);
  },

  getCategories() {
    return this.request('/categories');
  },

  // Cart
  getCart() {
    return this.request('/cart');
  },

  addToCart(productId, quantity = 1) {
    return this.request('/cart/items', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    });
  },

  updateCartItem(productId, quantity) {
    return this.request(`/cart/items/${productId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  },

  removeFromCart(productId) {
    return this.request(`/cart/items/${productId}`, {
      method: 'DELETE',
    });
  },

  clearCart() {
    return this.request('/cart', { method: 'DELETE' });
  },

  // Orders
  placeOrder(orderData) {
    return this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },

  getOrders() {
    return this.request('/orders');
  },

  getOrder(id) {
    return this.request(`/orders/${id}`);
  },
};
