// ─── Product Card Component ────────────────────────────────
function createProductCard(product, index = 0) {
  const effectivePrice = product.discount > 0
    ? (product.price * (1 - product.discount / 100)).toFixed(2)
    : product.price.toFixed(2);

  const card = document.createElement('div');
  card.className = 'product-card';
  card.style.animationDelay = `${index * 0.05}s`;
  card.id = `product-card-${product.id}`;

  let badges = '';
  if (!product.inStock) {
    badges = '<span class="product-badge badge-out-of-stock">Out of Stock</span>';
  } else if (product.discount > 0) {
    badges = `<span class="product-badge badge-discount">-${product.discount}%</span>`;
  }

  card.innerHTML = `
    <div class="product-card-image-wrapper">
      <img
        class="product-card-image"
        src="${product.image}"
        alt="${product.name}"
        loading="lazy"
        onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop'"
      />
      ${badges}
    </div>
    <div class="product-card-body">
      <div class="product-category">${product.category}</div>
      <h3 class="product-name">${product.name}</h3>
      <p class="product-description">${product.description}</p>
      <div class="product-card-footer">
        <div class="product-price">
          <span class="price-current">$${effectivePrice}</span>
          ${product.discount > 0 ? `<span class="price-original">$${product.price.toFixed(2)}</span>` : ''}
          <span class="price-unit">/ ${product.unit}</span>
        </div>
        <button
          class="btn-add-cart"
          id="add-to-cart-${product.id}"
          onclick="handleAddToCart('${product.id}')"
          ${!product.inStock ? 'disabled' : ''}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
          </svg>
          ${product.inStock ? 'Add' : 'N/A'}
        </button>
      </div>
    </div>
  `;

  return card;
}

async function handleAddToCart(productId) {
  const btn = document.getElementById(`add-to-cart-${productId}`);
  if (btn) {
    btn.disabled = true;
    btn.innerHTML = `<span style="font-size:0.9rem">✓</span> Added`;
  }

  try {
    await API.addToCart(productId, 1);
    Header.updateCartBadge();
    Toast.success('Added to cart!');
  } catch (err) {
    Toast.error(err.message);
  }

  setTimeout(() => {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
        Add
      `;
    }
  }, 1200);
}
