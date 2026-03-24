// ─── Home Page (Product Listing) ───────────────────────────
const HomePage = {
  currentCategory: null,
  searchQuery: '',

  async render() {
    const main = document.getElementById('main-content');
    Header.setActiveNav('home');

    main.innerHTML = `
      <div class="page-enter">
        <!-- Hero -->
        <section class="hero">
          <div class="hero-badge">
            <span>🌿</span> Fresh produce delivered daily
          </div>
          <h1>
            Your Favorite<br>
            <span class="gradient-text">Groceries, Delivered</span>
          </h1>
          <p>Browse our curated selection of fresh fruits, vegetables, dairy, and more. Quality you can taste.</p>
        </section>

        <!-- Search -->
        <div class="search-container">
          <svg class="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            type="text"
            class="search-input"
            id="search-input"
            placeholder="Search for groceries..."
            value="${this.searchQuery}"
          />
        </div>

        <!-- Categories -->
        <div class="categories" id="categories-container">
          <span class="category-chip ${!this.currentCategory ? 'active' : ''}" onclick="HomePage.filterCategory(null)" id="cat-all">
            🛒 All
          </span>
        </div>

        <!-- Products -->
        <div class="products-section-header">
          <h2 id="products-title">All Products</h2>
          <span class="product-count" id="product-count"></span>
        </div>
        <div class="product-grid" id="product-grid">
          ${this.renderSkeletons()}
        </div>
      </div>
    `;

    // Setup search listener
    const searchInput = document.getElementById('search-input');
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        this.searchQuery = e.target.value;
        this.loadProducts();
      }, 300);
    });

    // Load data
    await Promise.all([this.loadCategories(), this.loadProducts()]);
  },

  renderSkeletons() {
    return Array(8).fill('<div class="skeleton skeleton-card"></div>').join('');
  },

  async loadCategories() {
    try {
      const res = await API.getCategories();
      const container = document.getElementById('categories-container');
      if (!container) return;

      const chips = res.data.map(cat => `
        <span
          class="category-chip ${this.currentCategory === cat.name ? 'active' : ''}"
          onclick="HomePage.filterCategory('${cat.name}')"
          id="cat-${cat.name.toLowerCase()}"
        >
          ${cat.icon} ${cat.name}
          <span class="cat-count">${cat.count}</span>
        </span>
      `).join('');

      container.innerHTML = `
        <span class="category-chip ${!this.currentCategory ? 'active' : ''}" onclick="HomePage.filterCategory(null)" id="cat-all">
          🛒 All
        </span>
        ${chips}
      `;
    } catch (err) {
      console.error('Could not load categories:', err);
    }
  },

  async loadProducts() {
    try {
      const params = {};
      if (this.currentCategory) params.category = this.currentCategory;
      if (this.searchQuery) params.search = this.searchQuery;

      const res = await API.getProducts(params);
      const grid = document.getElementById('product-grid');
      const title = document.getElementById('products-title');
      const count = document.getElementById('product-count');

      if (!grid) return;

      if (res.data.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <div class="empty-state-icon">🔍</div>
            <h2>No products found</h2>
            <p>Try adjusting your search or filter</p>
          </div>
        `;
        if (count) count.textContent = '';
        return;
      }

      grid.innerHTML = '';
      res.data.forEach((product, i) => {
        grid.appendChild(createProductCard(product, i));
      });

      if (title) title.textContent = this.currentCategory || 'All Products';
      if (count) count.textContent = `${res.data.length} item${res.data.length !== 1 ? 's' : ''}`;
    } catch (err) {
      Toast.error('Failed to load products');
    }
  },

  filterCategory(category) {
    this.currentCategory = category;
    this.loadCategories();
    this.loadProducts();
  }
};
