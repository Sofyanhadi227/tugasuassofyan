/**
 * ROTI'27 - Menu Module
 * Handles menu page functionality
 */

class MenuManager {
  constructor() {
    this.filteredProducts = [];
    this.currentFilter = 'all';
  }

  init() {
    this.loadProducts();
    this.setupFilters();
    this.renderProducts();
    this.initScrollAnimations();
  }

  loadProducts() {
    // Load products from CONFIG
    this.filteredProducts = [...CONFIG.products];
  }

  setupFilters() {
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        this.setFilter(filter);

        // Update active state
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });
  }

  setFilter(category) {
    this.currentFilter = category;

    if (category === 'all') {
      this.filteredProducts = [...CONFIG.products];
    } else {
      const categoryMap = {
        sweet: 'roti-manis',
        bread: 'roti-tawar',
        pastry: 'pastry',
        drink: 'minuman'
      };
      this.filteredProducts = CONFIG.products.filter(
        p => p.category === categoryMap[category]
      );
    }

    this.renderProducts();
  }

  renderProducts() {
    const grid = document.querySelector('.menu-grid');
    if (!grid) return;

    if (this.filteredProducts.length === 0) {
      grid.innerHTML = `
        <div class="no-products" style="grid-column: 1/-1; text-align: center; padding: 48px;">
          <p style="color: #666; font-size: 1.1rem;">${i18n.t('loading')}</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = this.filteredProducts.map(product => this.createProductCard(product)).join('');

    // Re-init scroll animations for new elements
    setTimeout(() => this.initScrollAnimations(), 100);
  }

  createProductCard(product) {
    const name = i18n.currentLang === 'id' ? product.name_id : product.name_en;
    const desc = i18n.currentLang === 'id' ? product.desc_id : product.desc_en;
    const addText = i18n.t('product_add');

    return `
      <article class="product-card" data-id="${product.id}">
        <div class="product-card-image">
          <img src="${product.image}" alt="${name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300/F5F0EB/C8873A?text=${encodeURIComponent(name)}'">
          ${product.featured ? `<span class="product-card-badge">${i18n.t('product_featured')}</span>` : ''}
        </div>
        <div class="product-card-content">
          <span class="product-card-category">${this.getCategoryName(product.category)}</span>
          <h3>${name}</h3>
          <p>${desc}</p>
          <div class="product-card-footer">
            <span class="product-price">${formatRupiah(product.price)}</span>
            <button class="btn-add" onclick="cart.addItem(${JSON.stringify(product).replace(/"/g, '&quot;')})" title="${addText}">
              +
            </button>
          </div>
        </div>
      </article>
    `;
  }

  getCategoryName(category) {
    const map = {
      'roti-manis': i18n.currentLang === 'id' ? 'Roti Manis' : 'Sweet Bread',
      'roti-tawar': i18n.currentLang === 'id' ? 'Roti Tawar' : 'Artisan Bread',
      'pastry': 'Pastry',
      'minuman': i18n.currentLang === 'id' ? 'Minuman' : 'Drinks'
    };
    return map[category] || category;
  }

  initScrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('animate-in');
          }, index * 100);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    document.querySelectorAll('.product-card').forEach(el => {
      if (!el.classList.contains('animate-in')) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
      }
    });
  }
}

// Initialize menu manager
const menuManager = new MenuManager();

// Export for menu page initialization
window.menuManager = menuManager;
