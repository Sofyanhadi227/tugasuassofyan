# 🍞 Roti'27 - Toko Roti Artisan Website

Website bakery modern bilingual (Indonesia/English) untuk Roti'27.

---

## 📋 PANDUAN EDIT CEPAT

### 1️⃣ Edit Info Toko & Kontak
Buka file `js/config.js` → bagian `store`:

```javascript
store: {
  name: "Roti'27",           // Nama toko
  tagline: "Toko Roti Artisan",
  address: "Jl. Mawar No. 10",  // Alamat
  city: "Bandung",
  province: "Indonesia",
  hours: {
    open: "07:00",           // Jam buka (24 jam)
    close: "21:00",          // Jam tutup (24 jam)
    note: "Setiap hari"      // Catatan jam
  },
  email: "halo@roti27.id"
}
```

### 2️⃣ Edit Nomor WhatsApp
Buka file `js/config.js` → bagian `whatsapp`:

```javascript
whatsapp: {
  // ⚠️ PENTING: Format harus benar!
  // Salah: 081234567890 (dengan 0 di depan)
  // Benar: 6281234567890 (kode negara + nomor tanpa 0)
  number: "6281234567890",  // <-- GANTI INI
}
```

### 3️⃣ Edit Link Sosial Media
Buka file `js/config.js` → bagian `social`:

```javascript
social: {
  instagram: "roti27",       // Username Instagram
  tiktok: "roti27",          // Username TikTok
  whatsapp: "6281234567890"   // Nomor WA (sama dengan di atas)
}
```

### 4️⃣ Edit Produk
Buka file `js/config.js` → bagian `products`:

```javascript
products: [
  {
    id: 1,
    slug: "nama-url",                    // Untuk URL (tanpa spasi, pakai -)
    name_id: "Nama Produk Bahasa Indonesia",
    name_en: "Product Name in English",
    desc_id: "Deskripsi produk dalam Bahasa Indonesia.",
    desc_en: "Product description in English.",
    price: 50000,                        // Harga dalam Rupiah (tanpa . atau ,)
    category: "roti-manis",               // Kategori: roti-manis, roti-tawar, pastry, minuman
    image: "https://gambar.com/foto.jpg", // URL gambar
    featured: true                        // Tampilkan di halaman utama? (true/false)
  },
  // Tambah produk baru di bawah...
]
```

### 📝 Tips Edit Produk

**Kategori yang tersedia:**
- `roti-manis` - Roti manis & kue
- `roti-tawar` - Roti tawar artisan
- `pastry` - Semua jenis pastry
- `minuman` - Kopi, teh, jus, dll

**Featured = true** → Muncul di halaman utama (maksimal 4)

---

## 🎨 Edit Gambar Produk

### Menggunakan gambar online:
```javascript
image: "https://picsum.photos/seed/nama/400/300"
// Atau
image: "https://gambar.com/foto-roti.jpg"
```

### Menggunakan gambar lokal:
1. Simpan gambar di folder `images/`
2. Ubah path jadi:
```javascript
image: "images/roti-saya.jpg"
```

### Rekomendasi ukuran gambar:
- Rasio: 4:3 (contoh: 400x300 px)
- Format: JPG atau PNG
- Ukuran maksimal: 500KB per gambar

---

## 🚀 Cara Deploy ke Vercel

### Opsi 1: Via GitHub (Recommended)
1. Push semua file ke GitHub repository baru
2. Buka [vercel.com](https://vercel.com)
3. Klik "New Project"
4. Import repository dari GitHub
5. Klik "Deploy" - selesai!

### Opsi 2: Via CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
cd roti27
vercel

# Ikuti instruksi di terminal
```

### Opsi 3: Static Hosting Lain
Website ini 100% static (HTML/CSS/JS) - bisa dihosting di:
- Netlify
- GitHub Pages
- Hostinger
- Atau hosting static apapun

---

## 📁 Struktur File

```
roti27/
├── index.html           # Halaman utama
├── menu.html            # Katalog produk
├── about.html           # Tentang kami
├── contact.html         # Hubungi kami
├── vercel.json          # Konfigurasi Vercel
│
├── css/
│   └── style.css        # Styling website
│
├── js/
│   ├── config.js        # ⭐ PENGATURAN UTAMA (edit di sini!)
│   ├── i18n.js          # Sistem bilingual
│   ├── cart.js          # Keranjang belanja
│   ├── main.js          # Fungsi umum
│   └── menu.js          # Halaman menu
│
└── images/              # Folder untuk gambar (opsional)
    └── (simpan gambar produk di sini)
```

---

## ⚙️ Kustomisasi Tambahan

### Ubah warna utama
Buka `css/style.css` → bagian `:root`:

```css
:root {
  --bg-main: #FAF6F1;      /* Background utama */
  --primary: #3D2B1F;       /* Warna utama (coklat gelap) */
  --highlight: #C8873A;    /* Warna aksen (emas) */
  --text: #1C1C1C;          /* Warna teks */
  --card-bg: #FFFFFF;       /* Background kartu */
}
```

### Ubah font
Buka `index.html` (dan halaman lain) → bagian Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet">
```

---

## ❓ FAQ

**Q: Bagaimana cara menambah produk baru?**
A: Copy salah satu blok produk di `config.js`, paste di bawahnya, dan edit datanya.

**Q: Bagaimana cara mengubah bahasa default?**
A: Ganti baris ini di `i18n.js`:
```javascript
this.currentLang = localStorage.getItem('roti27-lang') || 'id';
```
Ubah `'id'` ke `'en'` jika ingin default English.

**Q: Apakah bisa pakai gambar dari HP/kamera?**
A: Ya! Upload ke hosting (ImgBB, Cloudinary, dll) atau simpan di folder `images/` lalu push ke hosting.

**Q: Bagaimana cara测试 website sebelum deploy?**
A: Jalankan `npx serve .` di terminal, lalu buka `localhost:3000`

---

## 📞 Dukungan

Jika ada pertanyaan, hubungi developer yang membuat website ini.

---

Dibuat dengan ❤️ untuk Roti'27
