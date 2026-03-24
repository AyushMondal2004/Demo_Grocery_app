// ─── Orders Page ───────────────────────────────────────────
const OrdersPage = {
  async render() {
    const main = document.getElementById('main-content');
    Header.setActiveNav('orders');

    try {
      const res = await API.getOrders();
      const orders = res.data;

      if (orders.length === 0) {
        main.innerHTML = `
          <div class="page-enter orders-page">
            <div class="empty-state">
              <div class="empty-state-icon">📦</div>
              <h2>No orders yet</h2>
              <p>Once you place an order, it will appear here.</p>
              <a href="#/" class="btn-shop-now" id="btn-start-shopping">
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

      const ordersHtml = orders.map((order, i) => {
        const date = new Date(order.createdAt).toLocaleDateString('en-US', {
          year: 'numeric', month: 'short', day: 'numeric',
          hour: '2-digit', minute: '2-digit'
        });

        const itemsHtml = order.items.map(item => `
          <div class="order-item">
            <div class="order-item-name">
              <span>${item.name}</span>
              <span class="order-item-qty">×${item.quantity}</span>
            </div>
            <span>$${item.subtotal.toFixed(2)}</span>
          </div>
        `).join('');

        return `
          <div class="order-card" style="animation-delay: ${i * 0.1}s">
            <div class="order-card-header">
              <span class="order-id">${order.id}</span>
              <span class="order-status status-${order.status}">● ${order.status}</span>
            </div>
            <div class="order-card-body">
              <div class="order-items-list">
                ${itemsHtml}
              </div>
              <div class="order-footer">
                <span class="order-total">Total: $${order.total.toFixed(2)}</span>
                <span class="order-date">${date}</span>
              </div>
              <div class="order-customer-info">
                <span>📍 ${order.deliveryAddress}</span>
                <span>👤 ${order.customerName} · 📞 ${order.customerPhone}</span>
              </div>
            </div>
          </div>
        `;
      }).join('');

      main.innerHTML = `
        <div class="page-enter orders-page">
          <h1 class="page-title">Your Orders</h1>
          <p class="page-subtitle">${orders.length} order${orders.length !== 1 ? 's' : ''} placed</p>
          ${ordersHtml}
        </div>
      `;
    } catch (err) {
      main.innerHTML = '<p class="text-center mt-2">Failed to load orders.</p>';
      Toast.error('Could not load orders');
    }
  }
};
