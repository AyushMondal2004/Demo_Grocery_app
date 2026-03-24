// ─── App Router & Initialization ───────────────────────────
const App = {
  routes: {
    '/': () => HomePage.render(),
    '/cart': () => CartPage.render(),
    '/checkout': () => CheckoutPage.render(),
    '/orders': () => OrdersPage.render(),
  },

  init() {
    // Initialize components
    Header.init();
    Toast.init();

    // Listen for hash changes
    window.addEventListener('hashchange', () => this.navigate());

    // Initial navigation
    this.navigate();
  },

  navigate() {
    const hash = window.location.hash.slice(1) || '/';
    const route = this.routes[hash];

    if (route) {
      // Scroll to top on navigation
      window.scrollTo({ top: 0, behavior: 'smooth' });
      route();
    } else {
      // Fallback to home
      window.location.hash = '#/';
    }
  }
};

// Start the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
