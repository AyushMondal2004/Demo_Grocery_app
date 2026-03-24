// ─── Cart Page ─────────────────────────────────────────────
const CartPage = {
  async render() {
    const main = document.getElementById('main-content');
    Header.setActiveNav('cart');

    try {
      const res = await API.getCart();
      const cart = res.data;

      if (cart.items.length === 0) {
        main.innerHTML = `
          <div class="page-enter cart-page">
            <div class="empty-state">
              <div class="empty-state-icon">🛒</div>
              <h2>Your cart is empty</h2>
              <p>Looks like you haven't added any items to your cart yet.</p>
              <a href="#/" class="btn-shop-now" id="btn-shop-now">
                Start Shopping
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
            </div>
          </div>
        `;
        return;
      }

      const itemsHtml = cart.items.map(item => {
        return `
          <div class="cart-item" id="cart-item-${item.productId}">
            <img
              class="cart-item-image"
              src="${item.product.image}"
              alt="${item.product.name}"
              onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop'"
            />
            <div class="cart-item-info">
              <div>
                <div class="cart-item-name">${item.product.name}</div>
                <div class="cart-item-price">$${item.effectivePrice.toFixed(2)} / ${item.product.unit}</div>
              </div>
              <div class="cart-item-actions">
                <div class="quantity-control">
                  <button class="qty-btn" id="qty-dec-${item.productId}" onclick="handleUpdateQty('${item.productId}', ${item.quantity - 1})">−</button>
                  <span class="qty-value">${item.quantity}</span>
                  <button class="qty-btn" id="qty-inc-${item.productId}" onclick="handleUpdateQty('${item.productId}', ${item.quantity + 1})">+</button>
                </div>
                <button class="btn-remove" id="remove-${item.productId}" onclick="handleRemoveItem('${item.productId}')">Remove</button>
              </div>
            </div>
            <div class="cart-item-subtotal">$${item.subtotal.toFixed(2)}</div>
          </div>
        `;
      }).join('');

      const savings = cart.items.reduce((sum, item) => {
        if (item.product.discount > 0) {
          const saved = (item.product.price - item.effectivePrice) * item.quantity;
          return sum + saved;
        }
        return sum;
      }, 0);

      main.innerHTML = `
        <div class="page-enter cart-page">
          <h1 class="page-title">Shopping Cart</h1>
          <p class="page-subtitle">${cart.itemCount} item${cart.itemCount !== 1 ? 's' : ''} in your cart</p>

          <div class="cart-items-list">
            ${itemsHtml}
          </div>

          <div class="cart-summary">
            <div class="cart-summary-row">
              <span>Subtotal (${cart.itemCount} items)</span>
              <span>$${cart.total.toFixed(2)}</span>
            </div>
            ${savings > 0 ? `
            <div class="cart-summary-row" style="color: var(--color-success);">
              <span>You save</span>
              <span>-$${savings.toFixed(2)}</span>
            </div>
            ` : ''}
            <div class="cart-summary-row">
              <span>Delivery</span>
              <span style="color: var(--color-success);">Free</span>
            </div>
            <div class="cart-summary-total">
              <span>Total</span>
              <span>$${cart.total.toFixed(2)}</span>
            </div>
            <a href="#/checkout">
              <button class="btn-checkout" id="btn-checkout">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>
                </svg>
                Proceed to Checkout
              </button>
            </a>
            <a href="#/">
              <button class="btn-continue-shopping" id="btn-continue-shopping">← Continue Shopping</button>
            </a>
          </div>
        </div>
      `;
    } catch (err) {
      main.innerHTML = '<p class="text-center mt-2">Failed to load cart.</p>';
      Toast.error('Could not load cart');
    }
  }
};
