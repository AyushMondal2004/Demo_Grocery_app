// ─── Header Component ──────────────────────────────────────
const Header = {
  badge: null,

  init() {
    this.badge = document.getElementById('cart-badge');
    this.updateCartBadge();
  },

  async updateCartBadge() {
    try {
      const res = await API.getCart();
      const count = res.data.itemCount || 0;
      if (this.badge) {
        if (count > 0) {
          this.badge.textContent = count;
          this.badge.style.display = 'flex';
        } else {
          this.badge.style.display = 'none';
        }
      }
    } catch {
      // Silently fail
    }
  },

  setActiveNav(page) {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.dataset.page === page);
    });
  },
};
