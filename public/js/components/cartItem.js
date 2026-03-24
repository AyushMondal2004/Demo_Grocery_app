// ─── Cart Item Component ───────────────────────────────────
function createCartItem(item) {
  const div = document.createElement('div');
  div.className = 'cart-item';
  div.id = `cart-item-${item.productId}`;

  div.innerHTML = `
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
  `;

  return div;
}

async function handleUpdateQty(productId, quantity) {
  try {
    if (quantity <= 0) {
      await API.removeFromCart(productId);
      Toast.info('Item removed from cart');
    } else {
      await API.updateCartItem(productId, quantity);
    }
    Header.updateCartBadge();
    // Re-render cart page
    if (typeof CartPage !== 'undefined') CartPage.render();
  } catch (err) {
    Toast.error(err.message);
  }
}

async function handleRemoveItem(productId) {
  try {
    await API.removeFromCart(productId);
    Header.updateCartBadge();
    Toast.info('Item removed from cart');
    if (typeof CartPage !== 'undefined') CartPage.render();
  } catch (err) {
    Toast.error(err.message);
  }
}
