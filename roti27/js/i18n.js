/**
 * ROTI'27 - Internationalization (i18n) Module
 * Handles bilingual support for Indonesian/English
 */

const translations = {
  id: {
    // Navbar
    nav_home: "Beranda",
    nav_menu: "Menu",
    nav_about: "Tentang",
    nav_contact: "Kontak",

    // Hero
    hero_tag: "Toko Roti Artisan",
    hero_title: "Roti Segar<br>Setiap Hari",
    hero_desc: "Dibuat dengan cinta dan bahan berkualitas tinggi, setiap roti kami adalah karya kecil yang sempurna untuk momen spesial Anda.",
    hero_cta: "Lihat Menu",
    hero_cta_secondary: "Cerita Kami",

    // Featured
    featured_title: "Menu Favorit",
    featured_subtitle: "Pilihan Terbaik",
    featured_desc: "Pilihan populer yang paling disukai pelanggan kami",

    // Why Us
    why_title: "Kenapa Memilih Kami?",
    why_subtitle: "Komitmen Kualitas",
    why_fresh_title: "Segar Setiap Hari",
    why_fresh_desc: "Semua produk kami dipanggang segar setiap pagi menggunakan bahan-bahan terbaik dan alami.",
    why_handmade_title: "Dibuat Tangan",
    why_handmade_desc: "Setiap roti dibuat dengan tangan oleh baker berpengalaman kami menggunakan teknik tradisional.",
    why_local_title: "Bahan Lokal",
    why_local_desc: "Kami mendukung petani lokal dengan memilih bahan-bahan berkualitas dari sumber terpercaya.",

    // Footer
    footer_brand: "Roti'27",
    footer_desc: "Toko roti artisan yang berkomitmen menghadirkan rasa terbaik dengan bahan berkualitas untuk setiap momen spesial Anda.",
    footer_quick: "Menu Cepat",
    footer_contact: "Kontak",
    footer_hours: "Jam Buka",
    footer_hours_text: "Setiap hari 06:00 - 21:00",
    footer_copyright: "© 2027 Roti'27. Hak cipta dilindungi.",

    // Menu Page
    menu_title: "Menu Kami",
    menu_subtitle: "PILIHAN RASA",
    menu_all: "Semua",
    menu_sweet: "Roti Manis",
    menu_bread: "Roti Tawar",
    menu_pastry: "Pastry",
    menu_drink: "Minuman",

    // Product Card
    product_add: "Tambah",
    product_added: "Ditambahkan!",
    product_featured: "Populer",

    // Cart
    cart_title: "Keranjang",
    cart_empty: "Keranjang kosong",
    cart_empty_desc: "Yuk, mulai pilih produk favoritmu!",
    cart_subtotal: "Subtotal",
    cart_order_wa: "Pesan via WhatsApp",
    cart_note: "Pesanan akan dikonfirmasi via WhatsApp",

    // About Page
    about_title: "Tentang Kami",
    about_subtitle: "CERITA KAMI",
    about_story: "Dimulai dari dapur kecil di tahun 2020, Roti'27 lahir dari mimpi sederhana: menghadirkan roti artisan berkualitas dengan harga terjangkau untuk semua orang.",
    about_story2: "Setiap hari, tim baker kami memulai работу sebelum fajar menyingsing, memilih bahan-bahan terbaik, dan mengubahnya menjadi roti-roti yang membawa kebahagiaan di setiap gigitan.",
    about_story3: "Hari ini, kami bangga melayani ribuan pelanggan setia yang percaya pada kualitas dan passion kami dalam membuat roti.",

    // Timeline
    timeline_2020: "Awalnya",
    timeline_2020_title: "Pertama Kali Dibuka",
    timeline_2020_desc: "Toko pertama kami dibuka di jalan kecil dengan mimpi besar.",
    timeline_2021: "Pertumbuhan",
    timeline_2021_title: "Mulai Populer",
    timeline_2021_desc: "Roti kami mulai dikenal dan disukai banyak orang.",
    timeline_2023: "Perluasan",
    timeline_2023_title: "Resep Baru",
    timeline_2023_desc: "Meluncurkan line pastry dan minuman.",
    timeline_2027: "Sekarang",
    timeline_2027_title: "Roti'27",
    timeline_2027_desc: "Menjadi salah satu toko roti artisan favorit.",

    // Contact Page
    contact_title: "Hubungi Kami",
    contact_subtitle: "PESAN SEKARANG",
    contact_form_name: "Nama Lengkap",
    contact_form_phone: "Nomor WhatsApp",
    contact_form_product: "Pilih Produk",
    contact_form_select: "-- Pilih Produk --",
    contact_form_qty: "Jumlah",
    contact_form_date: "Tanggal Ambil",
    contact_form_note: "Catatan (opsional)",
    contact_form_submit: "Kirim Pesanan",
    contact_info_title: "Info Kontak",
    contact_address_label: "Alamat",
    contact_address: "Jl. Artisan No. 27, Jakarta",
    contact_hours_label: "Jam Buka",
    contact_hours: "Setiap hari 06:00 - 21:00",
    contact_wa_label: "WhatsApp",
    contact_social_title: "Sosial Media",
    contact_map: "Lokasi Kami",

    // Contact Form Labels
    contact_form_placeholder_name: "Masukkan nama lengkap",
    contact_form_placeholder_phone: "08xxxxxxxxxx",
    contact_form_placeholder_note: "Tambahkan catatan khusus untuk pesanan Anda",
    contact_form_placeholder_qty: "1",

    // General
    see_menu: "Lihat Menu",
    learn_more: "Selengkapnya",
    loading: "Memuat...",
    error_occurred: "Terjadi kesalahan",
  },

  en: {
    // Navbar
    nav_home: "Home",
    nav_menu: "Menu",
    nav_about: "About",
    nav_contact: "Contact",

    // Hero
    hero_tag: "Artisan Bakery",
    hero_title: "Fresh Bread<br>Every Day",
    hero_desc: "Made with love and high-quality ingredients, every loaf is a perfect little masterpiece for your special moments.",
    hero_cta: "View Menu",
    hero_cta_secondary: "Our Story",

    // Featured
    featured_title: "Best Sellers",
    featured_subtitle: "TOP PICKS",
    featured_desc: "Popular choices loved by our customers",

    // Why Us
    why_title: "Why Choose Us?",
    why_subtitle: "QUALITY COMMITMENT",
    why_fresh_title: "Fresh Daily",
    why_fresh_desc: "All our products are baked fresh every morning using the best natural ingredients.",
    why_handmade_title: "Handmade",
    why_handmade_desc: "Every bread is handcrafted by our experienced bakers using traditional techniques.",
    why_local_title: "Local Ingredients",
    why_local_desc: "We support local farmers by sourcing quality ingredients from trusted suppliers.",

    // Footer
    footer_brand: "Roti'27",
    footer_desc: "Artisan bakery committed to bringing the best taste with quality ingredients for every special moment of yours.",
    footer_quick: "Quick Links",
    footer_contact: "Contact",
    footer_hours: "Opening Hours",
    footer_hours_text: "Daily 6:00 AM - 9:00 PM",
    footer_copyright: "© 2027 Roti'27. All rights reserved.",

    // Menu Page
    menu_title: "Our Menu",
    menu_subtitle: "CHOOSE YOUR FLAVOR",
    menu_all: "All",
    menu_sweet: "Sweet Bread",
    menu_bread: "Artisan Bread",
    menu_pastry: "Pastry",
    menu_drink: "Drinks",

    // Product Card
    product_add: "Add",
    product_added: "Added!",
    product_featured: "Popular",

    // Cart
    cart_title: "Cart",
    cart_empty: "Your cart is empty",
    cart_empty_desc: "Let's start picking your favorites!",
    cart_subtotal: "Subtotal",
    cart_order_wa: "Order via WhatsApp",
    cart_note: "Order will be confirmed via WhatsApp",

    // About Page
    about_title: "About Us",
    about_subtitle: "OUR STORY",
    about_story: "Starting from a small kitchen in 2020, Roti'27 was born from a simple dream: to bring quality artisan bread at affordable prices to everyone.",
    about_story2: "Every day, our baker team starts work before dawn, selecting the best ingredients, and transforming them into loaves that bring joy with every bite.",
    about_story3: "Today, we are proud to serve thousands of loyal customers who trust in our quality and passion for making bread.",

    // Timeline
    timeline_2020: "The Beginning",
    timeline_2020_title: "First Store Opened",
    timeline_2020_desc: "Our first store opened on a small street with big dreams.",
    timeline_2021: "Growing",
    timeline_2021_title: "Gaining Popularity",
    timeline_2021_desc: "Our bread started to be known and loved by many.",
    timeline_2023: "Expansion",
    timeline_2023_title: "New Recipes",
    timeline_2023_desc: "Launched pastry and beverage lines.",
    timeline_2027: "Now",
    timeline_2027_title: "Roti'27",
    timeline_2027_desc: "Becoming one of the favorite artisan bakeries.",

    // Contact Page
    contact_title: "Contact Us",
    contact_subtitle: "ORDER NOW",
    contact_form_name: "Full Name",
    contact_form_phone: "WhatsApp Number",
    contact_form_product: "Select Product",
    contact_form_select: "-- Select Product --",
    contact_form_qty: "Quantity",
    contact_form_date: "Pick-up Date",
    contact_form_note: "Notes (optional)",
    contact_form_submit: "Send Order",
    contact_info_title: "Contact Info",
    contact_address_label: "Address",
    contact_address: "Jl. Artisan No. 27, Jakarta",
    contact_hours_label: "Opening Hours",
    contact_hours: "Daily 6:00 AM - 9:00 PM",
    contact_wa_label: "WhatsApp",
    contact_social_title: "Social Media",
    contact_map: "Our Location",

    // Contact Form Labels
    contact_form_placeholder_name: "Enter your full name",
    contact_form_placeholder_phone: "08xxxxxxxxxx",
    contact_form_placeholder_note: "Add special notes for your order",
    contact_form_placeholder_qty: "1",

    // General
    see_menu: "View Menu",
    learn_more: "Learn More",
    loading: "Loading...",
    error_occurred: "An error occurred",
  }
};

// i18n class to manage translations
class I18n {
  constructor() {
    this.currentLang = localStorage.getItem('roti27-lang') || 'id';
    this.elements = document.querySelectorAll('[data-i18n]');
  }

  init() {
    this.updatePage();
    this.setupToggle();
    this.setupAnimations();
  }

  setupToggle() {
    const toggleBtns = document.querySelectorAll('.lang-toggle button');
    toggleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        if (lang !== this.currentLang) {
          this.currentLang = lang;
          localStorage.setItem('roti27-lang', lang);
          this.updatePage();
          this.updateToggleButtons();
        }
      });
    });
    this.updateToggleButtons();
  }

  updateToggleButtons() {
    const toggleBtns = document.querySelectorAll('.lang-toggle button');
    toggleBtns.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === this.currentLang);
    });
  }

  setupAnimations() {
    // Add fade animation when changing language
    this.elements.forEach(el => {
      el.style.opacity = '0';
      setTimeout(() => {
        el.style.transition = 'opacity 0.3s ease';
        el.style.opacity = '1';
      }, 50);
    });
  }

  updatePage() {
    const t = translations[this.currentLang];
    this.elements.forEach(el => {
      const key = el.dataset.i18n;
      if (t[key]) {
        // Check if content contains HTML
        if (el.innerHTML.includes('<br') || t[key].includes('<br')) {
          el.innerHTML = t[key];
        } else {
          el.textContent = t[key];
        }
        // Add fade class for animation
        el.classList.add('fade-transition');
        setTimeout(() => el.classList.remove('fade-transition'), 300);
      }
    });

    // Update HTML lang attribute
    document.documentElement.lang = this.currentLang;

    // Dispatch event for other components to update
    document.dispatchEvent(new CustomEvent('roti27-lang-change', { detail: { lang: this.currentLang } }));
  }

  t(key) {
    return translations[this.currentLang][key] || key;
  }
}

// Initialize i18n
const i18n = new I18n();

// Export for use in other modules
window.i18n = i18n;
window.translations = translations;
