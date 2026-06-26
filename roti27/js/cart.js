/**
 * ROTI'27 - Cart Module
 * Handles shopping cart functionality with localStorage
 */

class Cart {
  constructor() {
    this.items = JSON.parse(localStorage.getItem('roti27-cart')) || [];
    this.init();
  }

  init() {
    this.renderCartButton();
    this.setupDrawer();
    this.setupOverlay();
    this.createCheckoutModal();
  }

  // Add item to cart
  addItem(product) {
    const existingItem = this.items.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({
        id: product.id,
        name_id: product.name_id,
        name_en: product.name_en,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }

    this.save();
    this.renderCartButton();
    this.showNotification(' Ditambahkan!');
  }

  // Remove item from cart
  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.save();
    this.renderCartButton();
    this.renderDrawerContent();
  }

  // Update item quantity
  updateQuantity(productId, change) {
    const item = this.items.find(item => item.id === productId);
    if (item) {
      item.quantity += change;
      if (item.quantity <= 0) {
        this.removeItem(productId);
      } else {
        this.save();
        this.renderCartButton();
        this.renderDrawerContent();
      }
    }
  }

  // Calculate total
  getTotal() {
    return this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }

  // Get total items count
  getTotalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  // Save to localStorage
  save() {
    localStorage.setItem('roti27-cart', JSON.stringify(this.items));
  }

  // Render cart button with badge
  renderCartButton() {
    const badge = document.querySelector('.cart-badge');
    const count = this.getTotalItems();
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }
  }

  // Setup drawer
  setupDrawer() {
    const cartBtn = document.querySelector('.cart-btn');
    const drawer = document.querySelector('.cart-drawer');
    const closeBtn = document.querySelector('.cart-close');

    if (cartBtn && drawer) {
      cartBtn.addEventListener('click', () => {
        this.openDrawer();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        this.closeDrawer();
      });
    }
  }

  // Setup overlay
  setupOverlay() {
    const overlay = document.querySelector('.cart-overlay');
    if (overlay) {
      overlay.addEventListener('click', () => {
        this.closeDrawer();
      });
    }
  }

  // Open drawer
  openDrawer() {
    const drawer = document.querySelector('.cart-drawer');
    const overlay = document.querySelector('.cart-overlay');

    if (drawer) drawer.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    this.renderDrawerContent();
  }

  // Close drawer
  closeDrawer() {
    const drawer = document.querySelector('.cart-drawer');
    const overlay = document.querySelector('.cart-overlay');

    if (drawer) drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Render drawer content
  renderDrawerContent() {
    const itemsContainer = document.querySelector('.cart-items');
    const subtotalEl = document.querySelector('.cart-subtotal-value');
    const waBtn = document.querySelector('.btn-wa');

    if (!itemsContainer) return;

    if (this.items.length === 0) {
      itemsContainer.innerHTML = `
        <div class="cart-empty">
          <div class="cart-empty-icon">🧺</div>
          <p data-i18n="cart_empty">${i18n.t('cart_empty')}</p>
          <p style="font-size: 0.9rem; margin-top: 8px;" data-i18n="cart_empty_desc">${i18n.t('cart_empty_desc')}</p>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = formatRupiah(0);
      if (waBtn) waBtn.style.display = 'none';
    } else {
      itemsContainer.innerHTML = this.items.map(item => `
        <div class="cart-item">
          <div class="cart-item-image">
            <img src="${item.image}" alt="${i18n.currentLang === 'id' ? item.name_id : item.name_en}" onerror="this.src='https://via.placeholder.com/80x80?text=No+Image'">
          </div>
          <div class="cart-item-details">
            <div class="cart-item-name">${i18n.currentLang === 'id' ? item.name_id : item.name_en}</div>
            <div class="cart-item-price">${formatRupiah(item.price)}</div>
            <div class="cart-item-qty">
              <button class="qty-btn" onclick="cart.updateQuantity(${item.id}, -1)">−</button>
              <span>${item.quantity}</span>
              <button class="qty-btn" onclick="cart.updateQuantity(${item.id}, 1)">+</button>
            </div>
            <a href="#" class="cart-item-remove" onclick="cart.removeItem(${item.id}); return false;">Hapus</a>
          </div>
        </div>
      `).join('');

      if (subtotalEl) subtotalEl.textContent = formatRupiah(this.getTotal());
      if (waBtn) {
        waBtn.style.display = 'flex';
        waBtn.onclick = () => this.openCheckoutModal();
      }
    }
  }

  // Create checkout modal
  createCheckoutModal() {
    // Check if modal already exists
    if (document.querySelector('.checkout-modal')) return;

    const modal = document.createElement('div');
    modal.className = 'checkout-modal';
    modal.innerHTML = `
      <div class="checkout-modal-content">
        <div class="checkout-modal-header">
          <h3>📝 Lengkapi Data Diri</h3>
          <button class="checkout-modal-close" onclick="cart.closeCheckoutModal()">✕</button>
        </div>
        <form id="checkout-form" onsubmit="cart.submitCheckout(event)">
          <div class="checkout-form-section">
            <h4>👤 Data Pembeli</h4>

            <div class="checkout-form-row">
              <div class="checkout-form-group">
                <label for="checkout-name">Nama Lengkap *</label>
                <input type="text" id="checkout-name" name="name" required placeholder="Masukkan nama lengkap">
              </div>
              <div class="checkout-form-group">
                <label for="checkout-phone">No. WhatsApp *</label>
                <input type="tel" id="checkout-phone" name="phone" required placeholder="08xxxxxxxxxx">
              </div>
            </div>

            <div class="checkout-form-group">
              <label for="checkout-address">Alamat Lengkap *</label>
              <textarea id="checkout-address" name="address" required rows="2" placeholder="Masukkan alamat (Rt/Rw, Kelurahan, Kecamatan, Kota)"></textarea>
            </div>
          </div>

          <div class="checkout-form-section">
            <h4>📅 Jadwal Pengambilan</h4>

            <div class="checkout-form-row">
              <div class="checkout-form-group">
                <label for="checkout-date">Tanggal Ambil *</label>
                <input type="date" id="checkout-date" name="date" required>
              </div>
              <div class="checkout-form-group">
                <label for="checkout-time">Jam Ambil *</label>
                <select id="checkout-time" name="time" required>
                  <option value="">-- Pilih Jam --</option>
                  <option value="06:00 - 07:00">06:00 - 07:00</option>
                  <option value="07:00 - 08:00">07:00 - 08:00</option>
                  <option value="08:00 - 09:00">08:00 - 09:00</option>
                  <option value="09:00 - 10:00">09:00 - 10:00</option>
                  <option value="10:00 - 11:00">10:00 - 11:00</option>
                  <option value="11:00 - 12:00">11:00 - 12:00</option>
                  <option value="12:00 - 13:00">12:00 - 13:00</option>
                  <option value="13:00 - 14:00">13:00 - 14:00</option>
                  <option value="14:00 - 15:00">14:00 - 15:00</option>
                  <option value="15:00 - 16:00">15:00 - 16:00</option>
                  <option value="16:00 - 17:00">16:00 - 17:00</option>
                  <option value="17:00 - 18:00">17:00 - 18:00</option>
                  <option value="18:00 - 19:00">18:00 - 19:00</option>
                  <option value="19:00 - 20:00">19:00 - 20:00</option>
                  <option value="20:00 - 21:00">20:00 - 21:00</option>
                </select>
              </div>
            </div>
          </div>

          <div class="checkout-form-section">
            <h4>💳 Pembayaran</h4>
            <div class="checkout-form-group">
              <label for="checkout-payment">Metode Pembayaran *</label>
              <select id="checkout-payment" name="payment" required>
                <option value="">-- Pilih Metode --</option>
                <option value="Cash (Bayar di Tempat)">Cash (Bayar di Tempat)</option>
                <option value="Transfer Bank BCA">Transfer Bank BCA</option>
                <option value="Transfer Bank Mandiri">Transfer Bank Mandiri</option>
                <option value="Transfer Bank BRI">Transfer Bank BRI</option>
                <option value="Transfer Bank BNI">Transfer Bank BNI</option>
                <option value="OVO">OVO</option>
                <option value="DANA">DANA</option>
                <option value="GoPay">GoPay</option>
                <option value="ShopeePay">ShopeePay</option>
              </select>
            </div>
          </div>

          <div class="checkout-form-section">
            <h4>📋 Ringkasan Pesanan</h4>
            <div id="checkout-summary" class="checkout-summary"></div>
          </div>

          <button type="submit" class="btn btn-wa-checkout">
            💬 Kirim Pesanan via WhatsApp
          </button>
        </form>
      </div>
    `;

    document.body.appendChild(modal);

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
      .checkout-modal {
        display: none;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.6);
        z-index: 2000;
        overflow-y: auto;
        padding: 20px;
      }
      .checkout-modal.open {
        display: flex;
        align-items: flex-start;
        justify-content: center;
      }
      .checkout-modal-content {
        background: #fff;
        border-radius: 16px;
        max-width: 500px;
        width: 100%;
        margin: 20px auto;
        max-height: calc(100vh - 40px);
        overflow-y: auto;
      }
      .checkout-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 20px;
        border-bottom: 1px solid #e8e4e0;
        position: sticky;
        top: 0;
        background: #fff;
        border-radius: 16px 16px 0 0;
      }
      .checkout-modal-header h3 {
        font-family: 'Playfair Display', serif;
        color: #3D2B1F;
        margin: 0;
      }
      .checkout-modal-close {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: #f5f0eb;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        transition: all 0.3s;
      }
      .checkout-modal-close:hover {
        background: #3D2B1F;
        color: #fff;
      }
      #checkout-form {
        padding: 20px;
      }
      .checkout-form-section {
        margin-bottom: 20px;
        padding-bottom: 20px;
        border-bottom: 1px dashed #e8e4e0;
      }
      .checkout-form-section:last-of-type {
        border-bottom: none;
      }
      .checkout-form-section h4 {
        color: #3D2B1F;
        margin-bottom: 16px;
        font-size: 1rem;
      }
      .checkout-form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      .checkout-form-group {
        margin-bottom: 12px;
      }
      .checkout-form-group label {
        display: block;
        font-size: 0.85rem;
        font-weight: 600;
        color: #3D2B1F;
        margin-bottom: 6px;
      }
      .checkout-form-group input,
      .checkout-form-group select,
      .checkout-form-group textarea {
        width: 100%;
        padding: 12px 14px;
        border: 2px solid #e8e4e0;
        border-radius: 8px;
        font-size: 0.95rem;
        font-family: inherit;
        transition: border-color 0.3s;
        background: #FAF6F1;
      }
      .checkout-form-group input:focus,
      .checkout-form-group select:focus,
      .checkout-form-group textarea:focus {
        outline: none;
        border-color: #C8873A;
        background: #fff;
      }
      .checkout-summary {
        background: #FAF6F1;
        padding: 16px;
        border-radius: 8px;
      }
      .checkout-summary-item {
        display: flex;
        justify-content: space-between;
        padding: 8px 0;
        border-bottom: 1px solid #e8e4e0;
        font-size: 0.9rem;
      }
      .checkout-summary-item:last-child {
        border-bottom: none;
      }
      .checkout-summary-total {
        display: flex;
        justify-content: space-between;
        padding: 12px 0 0;
        font-weight: 700;
        color: #3D2B1F;
        font-size: 1.1rem;
      }
      .btn-wa-checkout {
        width: 100%;
        padding: 16px;
        background: #25D366;
        color: white;
        font-size: 1rem;
        font-weight: 600;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s;
        margin-top: 10px;
      }
      .btn-wa-checkout:hover {
        background: #1da851;
        transform: translateY(-2px);
      }
      @media (max-width: 480px) {
        .checkout-form-row {
          grid-template-columns: 1fr;
        }
        .checkout-modal {
          padding: 10px;
        }
        .checkout-modal-content {
          margin: 10px auto;
        }
      }
    `;
    document.head.appendChild(style);

    // Set minimum date
    const dateInput = document.getElementById('checkout-date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.setAttribute('min', today);
    }
  }

  // Open checkout modal
  openCheckoutModal() {
    const modal = document.querySelector('.checkout-modal');
    if (!modal) return;

    // Update summary
    this.updateCheckoutSummary();

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  // Close checkout modal
  closeCheckoutModal() {
    const modal = document.querySelector('.checkout-modal');
    if (modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  // Update checkout summary
  updateCheckoutSummary() {
    const summary = document.getElementById('checkout-summary');
    if (!summary) return;

    let html = '';
    this.items.forEach(item => {
      const name = i18n.currentLang === 'id' ? item.name_id : item.name_en;
      html += `
        <div class="checkout-summary-item">
          <span>${name} x${item.quantity}</span>
          <span>${formatRupiah(item.price * item.quantity)}</span>
        </div>
      `;
    });
    html += `
      <div class="checkout-summary-total">
        <span>Total</span>
        <span>${formatRupiah(this.getTotal())}</span>
      </div>
    `;
    summary.innerHTML = html;
  }

  // Submit checkout
  submitCheckout(e) {
    e.preventDefault();

    const form = e.target;
    const name = form.name.value;
    const phone = form.phone.value;
    const address = form.address.value;
    const date = form.date.value;
    const time = form.time.value;
    const payment = form.payment.value;

    // Generate WhatsApp message
    let message = `🍞 *PESANAN BARU - ${CONFIG.store.name}*\n`;
    message += `${'═'.repeat(30)}\n\n`;

    message += `📋 *DATA PEMBELI*\n`;
    message += `• Nama: ${name}\n`;
    message += `• WhatsApp: ${phone}\n`;
    message += `• Alamat: ${address}\n\n`;

    message += `🧾 *PESANAN*\n`;
    this.items.forEach(item => {
      const itemName = i18n.currentLang === 'id' ? item.name_id : item.name_en;
      message += `• ${itemName} x${item.quantity} = ${formatRupiah(item.price * item.quantity)}\n`;
    });
    message += `\n• *TOTAL: ${formatRupiah(this.getTotal())}*\n\n`;

    message += `📅 *JADWAL*\n`;
    message += `• Tanggal: ${date}\n`;
    message += `• Jam: ${time}\n\n`;

    message += `💳 *PEMBAYARAN*\n`;
    message += `• Metode: ${payment}\n\n`;

    message += `${'═'.repeat(30)}\n`;
    message += `_Pesanan dari website ${CONFIG.store.name}_`;

    // Send to WhatsApp
    const waLink = getWaLink(message);
    window.open(waLink, '_blank');

    // Close modal and cart
    this.closeCheckoutModal();
    this.closeDrawer();

    // Clear cart after order
    setTimeout(() => {
      this.items = [];
      this.save();
      this.renderCartButton();
    }, 1000);
  }

  // Generate WhatsApp message
  generateWAMessage(buyerData = {}) {
    const currentLang = i18n.currentLang;
    let message = `🍞 *PESANAN - ${CONFIG.store.name}*\n\n`;

    this.items.forEach(item => {
      const name = currentLang === 'id' ? item.name_id : item.name_en;
      message += `• ${name} x${item.quantity} = ${formatRupiah(item.price * item.quantity)}\n`;
    });

    message += `\n*Total: ${formatRupiah(this.getTotal())}*`;
    return message;
  }

  // Show notification
  showNotification(text) {
    const existing = document.querySelector('.cart-notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = 'cart-notification';
    notification.innerHTML = `<span>✓</span> ${text}`;
    notification.style.cssText = `
      position: fixed;
      bottom: 100px;
      right: 32px;
      background: #25D366;
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      font-weight: 600;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 1001;
      animation: slideInNotif 0.3s ease, fadeOutNotif 0.3s ease 1.7s forwards;
    `;

    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideInNotif {
        from { transform: translateX(100px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      @keyframes fadeOutNotif {
        to { opacity: 0; transform: translateY(10px); }
      }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);
    setTimeout(() => notification.remove(), 2000);
  }
}

// Initialize cart
const cart = new Cart();
window.cart = cart;
