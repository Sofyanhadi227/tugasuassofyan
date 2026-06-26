/**
 * ================================================
 * ROTI'27 - CONFIGURATION FILE
 * ================================================
 * Edit file ini untuk mengubah pengaturan website.
 * Bagian-bagian yang bisa diubah:
 * 1. Info Toko (nama, alamat, jam buka)
 * 2. Nomor WhatsApp
 * 3. Link Sosial Media
 * 4. Info produk
 * ================================================
 */

const CONFIG = {
  // ============================================
  // INFO TOKO
  // ============================================
  store: {
    name: "Roti'B27",
    tagline: "Toko Roti Artisan",

    // Alamat lengkap
    address: "Jl. panancangan",
    city: "Serang",
    province: "Indonesia",

    // Jam buka (format 24 jam)
    hours: {
      open: "06:00",
      close: "21:00",
      note: "Setiap hari" // atau "Senin-Sabtu", dll
    },

    // Email
    email: "sopianhadi09622@gmail.com",
  },

  // ============================================
  // NOMOR WHATSAPP (GANTI INI!)
  // Format: kode negara + nomor (tanpa + atau 0 di depan)
  // Contoh: 6281234567890 (bukan 081234567890)
  // ============================================
  whatsapp: {
    number: "6283826528902",  // <-- GANTI DENGAN NOMOR ANDA
    messagePrefix: {
      id: "Halo Roti'27! Saya ingin memesan:",
      en: "Hello Roti'27! I would like to order:"
    }
  },

  // ============================================
  // SOSIAL MEDIA
  // ============================================
  social: {
    instagram: "rotiB27",
    tiktok: "rotiB27",
    whatsapp: "6283826528902", // sama dengan nomor WA di atas
  },

  // ============================================
  // PRODUK
  // ============================================
  products: [
    // === ROTI MANIS ===
    {
      id: 1,
      slug: "croissant-mentega",
      name_id: "Croissant Mentega",
      name_en: "Butter Croissant",
      desc_id: "Croissant renyah berlapis dengan mentega premium, dipanggang segar setiap pagi.",
      desc_en: "Flaky layered croissant with premium butter, baked fresh every morning.",
      price: 38000,
      category: "roti-manis",
      image: "images/Butter Croissant.jpeg",
      featured: true
    },
    {
      id: 2,
      slug: "donat-coklat",
      name_id: "Donat Coklat",
      name_en: "Chocolate Donut",
      desc_id: "Donat lembut dengan ganache coklat Belgia dan taburan choco chips.",
      desc_en: "Soft donut with Belgian chocolate ganache and choco chip topping.",
      price: 28000,
      category: "roti-manis",
      image: "images/Donat Coklat.jpeg",
      featured: true
    },
    {
      id: 3,
      slug: "brioche-klasik",
      name_id: "Brioche Klasik",
      name_en: "Classic Brioche",
      desc_id: "Roti manis Prancis dengan tekstur lembut seperti kue, cocok untuk sarapan.",
      desc_en: "Sweet French bread with cake-like texture, perfect for breakfast.",
      price: 45000,
      category: "roti-manis",
      image: "images/Brioche Klasik.jpeg",
      featured: false
    },

    // === ROTI TAWAR ===
    {
      id: 4,
      slug: "sourdough-klasik",
      name_id: "Sourdough Klasik",
      name_en: "Classic Sourdough",
      desc_id: "Roti fermentasi 24 jam dengan kulit renyah dan tekstur lembut di dalam.",
      desc_en: "24-hour fermented bread with crispy crust and soft crumb.",
      price: 65000,
      category: "roti-tawar",
      image: "images/Sourdough Klasik.webp",
      featured: true
    },
    {
      id: 5,
      slug: "whole-wheat-bread",
      name_id: "Roti Gandum Utuh",
      name_en: "Whole Wheat Bread",
      desc_id: "Roti sehat dari tepung gandum utuh, tinggi serat dan nutrisi.",
      desc_en: "Healthy bread made from whole wheat flour, high in fiber and nutrients.",
      price: 55000,
      category: "roti-tawar",
      image: "images/Roti Gandum Utuh.jpeg",
      featured: false
    },
    {
      id: 6,
      slug: "baguette-prancis",
      name_id: "Baguette Prancis",
      name_en: "French Baguette",
      desc_id: "Baguette autentik dengan kulit yang renyah dan interior yang kenyal.",
      desc_en: "Authentic baguette with crispy crust and chewy interior.",
      price: 42000,
      category: "roti-tawar",
      image: "images/Baguette Prancis.jpeg",
      featured: false
    },

    // === PASTRY ===
    {
      id: 7,
      slug: "pain-au-chocolat",
      name_id: "Pain au Chocolat",
      name_en: "Pain au Chocolat",
      desc_id: "Pastry Prancis dengan coklat batangan premium di dalamnya.",
      desc_en: "French pastry with premium chocolate bar inside.",
      price: 48000,
      category: "pastry",
      image: "images/Pain au Chocolat.jpeg",
      featured: true
    },
    {
      id: 8,
      slug: "apple-pie-mini",
      name_id: "Apple Pie Mini",
      name_en: "Mini Apple Pie",
      desc_id: "Mini pie dengan isian apel pilihan dan rempah kayu manis.",
      desc_en: "Mini pie with choice apple filling and cinnamon spice.",
      price: 52000,
      category: "pastry",
      image: "images/Apple Pie Mini.jpeg",
      featured: false
    },
    {
      id: 9,
      slug: "danish-strawberry",
      name_id: "Danish Strawberry",
      name_en: "Danish Strawberry",
      desc_id: "Pastry Denmark dengan selai stroberi segar dan cream cheese.",
      desc_en: "Danish pastry with fresh strawberry jam and cream cheese.",
      price: 46000,
      category: "pastry",
      image: "images/danish-strawberry.webp",
      featured: false
    },

    // === MINUMAN ===
    {
      id: 10,
      slug: "cappuccino",
      name_id: "Cappuccino",
      name_en: "Cappuccino",
      desc_id: "Espresso dengan steamed milk dan foam tebal Italia.",
      desc_en: "Espresso with steamed milk and thick Italian foam.",
      price: 35000,
      category: "minuman",
      image: "images/Cappuccino.jpeg",
      featured: false
    },
    {
      id: 11,
      slug: "matcha-latte",
      name_id: "Matcha Latte",
      name_en: "Matcha Latte",
      desc_id: "Matcha premium Uji Jepang dengan susu segar dan tekstur creamy.",
      desc_en: "Premium Uji Japan matcha with fresh milk and creamy texture.",
      price: 42000,
      category: "minuman",
      image: "images/Matcha Latte.jpeg",
      featured: false
    },
    {
      id: 12,
      slug: "teh-tarik",
      name_id: "Teh Tarik",
      name_en: "Teh Tarik",
      desc_id: "Teh susu tradisional dengan teknik tarik yang menghasilkan busa creamy.",
      desc_en: "Traditional milk tea with pulling technique producing creamy foam.",
      price: 25000,
      category: "minuman",
      image: "images/Teh Tarik.jpeg",
      featured: false
    }
  ]
};

// ================================================
// HELPERS (Jangan diubah)
// ================================================

// Format harga ke Rupiah
function formatRupiah(price) {
  return 'Rp ' + price.toLocaleString('id-ID');
}

// Format nomor WhatsApp untuk link
function getWaLink(message = "") {
  const number = CONFIG.whatsapp.number;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

// Format jam buka untuk display
function getFormattedHours() {
  const { open, close, note } = CONFIG.store.hours;
  const timeStr = `${open} - ${close}`;
  if (note) {
    return `${note} ${timeStr}`;
  }
  return timeStr;
}

// Get full address
function getFullAddress() {
  return `${CONFIG.store.address}, ${CONFIG.store.city}`;
}

// Get products (optionally filtered)
function getProducts(category = 'all') {
  if (category === 'all') return CONFIG.products;
  return CONFIG.products.filter(p => p.category === category);
}

// Get featured products
function getFeaturedProducts() {
  return CONFIG.products.filter(p => p.featured);
}

// Get product by ID
function getProductById(id) {
  return CONFIG.products.find(p => p.id === id);
}

// ================================================
// EXPORT KE GLOBAL
// ================================================
window.CONFIG = CONFIG;
window.formatRupiah = formatRupiah;
window.getWaLink = getWaLink;
window.getFormattedHours = getFormattedHours;
window.getFullAddress = getFullAddress;
window.getProducts = getProducts;
window.getFeaturedProducts = getFeaturedProducts;
window.getProductById = getProductById;
