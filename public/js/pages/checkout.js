// ─── Checkout Page ─────────────────────────────────────────
const CheckoutPage = {
  async render() {
    const main = document.getElementById('main-content');
    Header.setActiveNav('cart');

    try {
      const res = await API.getCart();
      const cart = res.data;

      if (cart.items.length === 0) {
        window.location.hash = '#/cart';
        return;
      }

      const orderItemsHtml = cart.items.map(item => `
        <div class="checkout-item">
          <span>${item.product.name} × ${item.quantity}</span>
          <span>$${item.subtotal.toFixed(2)}</span>
        </div>
      `).join('');

      main.innerHTML = `
        <div class="page-enter checkout-page">
          <h1 class="page-title">Checkout</h1>
          <p class="page-subtitle">Complete your order</p>

          <div class="checkout-order-summary">
            <h3>📦 Order Summary</h3>
            ${orderItemsHtml}
            <div class="checkout-total">
              <span>Total</span>
              <span>$${cart.total.toFixed(2)}</span>
            </div>
          </div>

          <form class="checkout-form" id="checkout-form" onsubmit="CheckoutPage.handleSubmit(event)">
            <div class="form-group">
              <label class="form-label" for="customer-name">Full Name</label>
              <input type="text" class="form-input" id="customer-name" placeholder="John Doe" required />
            </div>

            <div class="form-group">
              <label class="form-label" for="customer-phone">Phone Number</label>
              <input type="tel" class="form-input" id="customer-phone" placeholder="+1 (555) 123-4567" required />
            </div>

            <div class="form-group">
              <label class="form-label" for="delivery-address">Delivery Address</label>
              <textarea class="form-input textarea" id="delivery-address" placeholder="Enter your full delivery address" required></textarea>
            </div>

            <button type="submit" class="btn-place-order" id="btn-place-order">
              🛍️ Place Order — $${cart.total.toFixed(2)}
            </button>
          </form>
        </div>
      `;
    } catch (err) {
      Toast.error('Could not load checkout');
      window.location.hash = '#/cart';
    }
  },

  async handleSubmit(e) {
    e.preventDefault();

    const btn = document.getElementById('btn-place-order');
    btn.disabled = true;
    btn.innerHTML = '<span>Processing...</span>';

    const customerName = document.getElementById('customer-name').value.trim();
    const customerPhone = document.getElementById('customer-phone').value.trim();
    const deliveryAddress = document.getElementById('delivery-address').value.trim();

    try {
      const res = await API.placeOrder({ customerName, customerPhone, deliveryAddress });
      const order = res.data;

      Header.updateCartBadge();

      // Show success
      const main = document.getElementById('main-content');
      main.innerHTML = `
        <div class="page-enter checkout-page">
          <div class="order-success">
            <div class="success-icon">✅</div>
            <h1 class="page-title">Order Confirmed!</h1>
            <p class="page-subtitle">Your order has been placed successfully</p>

            <div class="checkout-order-summary" style="text-align: left; margin-top: 2rem;">
              <h3>Order Details</h3>
              <div class="checkout-item" style="margin-top: 0.5rem;">
                <span><strong>Order ID</strong></span>
                <span><strong>${order.id}</strong></span>
              </div>
              <div class="checkout-item">
                <span>Status</span>
                <span style="color: var(--color-success); font-weight: 600;">✓ ${order.status}</span>
              </div>
              <div class="checkout-item">
                <span>Items</span>
                <span>${order.itemCount} items</span>
              </div>
              <div class="checkout-total">
                <span>Total Paid</span>
                <span>$${order.total.toFixed(2)}</span>
              </div>
            </div>

            <div style="display: flex; gap: 1rem; justify-content: center; margin-top: 2rem; flex-wrap: wrap;">
              <a href="#/" class="btn-shop-now" id="btn-continue-after-order">Continue Shopping</a>
              <a href="#/orders" class="btn-shop-now" id="btn-view-orders" style="background: var(--color-bg-elevated); border: 1px solid var(--color-border);">View Orders</a>
            </div>
          </div>
        </div>
      `;

      Toast.success('Order placed successfully! 🎉');
    } catch (err) {
      btn.disabled = false;
      btn.innerHTML = '🛍️ Place Order';
      Toast.error(err.message);
    }
  }
};
