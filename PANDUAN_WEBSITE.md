# 🌐 Website Unifast Blockchain - Panduan Lengkap

**Status:** ✅ SELESAI  
**Versi:** 1.0.0  
**Tanggal:** February 19, 2026

---

## 📋 Daftar Isi

1. [Struktur File](#struktur-file)
2. [Fitur Website](#fitur-website)
3. [Cara Menjalankan](#cara-menjalankan)
4. [Konfigurasi](#konfigurasi)
5. [Customisasi](#customisasi)
6. [Deployment](#deployment)

---

## 📁 Struktur File

```
website/
├── index.html              # Landing page (halaman utama)
├── dashboard.html          # Dashboard staking
├── docs.html               # Halaman dokumentasi
├── README.md               # Dokumentasi (English)
├── PANDUAN_WEBSITE.md      # Dokumentasi (Indonesia)
├── start-server.bat        # Script untuk server lokal (Windows)
├── css/
│   ├── style.css           # Style utama
│   ├── dashboard.css       # Style dashboard
│   └── docs.css            # Style dokumentasi
└── js/
    ├── web3.js             # Integrasi Web3 & wallet
    ├── app.js              # Script landing page
    ├── dashboard.js        # Script dashboard
    └── docs.js             # Script dokumentasi
```

---

## ✨ Fitur Website

### 1. **Landing Page** (`index.html`)

✅ **Hero Section**
- Judul menarik dengan gradient
- Badge "Audited & Secure"
- Tombol CTA (Start Staking, Read Docs)
- Statistik (TVL, Stakers, APY, Max Supply)
- Animasi floating cards

✅ **Features Section**
- 6 feature cards dengan icon
- Hover effects
- Responsive grid layout

✅ **Tokenomics Section**
- 6 token info cards
- Display: Token Name, Symbol, Supply, dll

✅ **Staking Section**
- Form stake dengan input amount
- Display balance user
- Info: Minimum stake, duration, reward rate
- Tombol: Stake, Claim Rewards, Unstake

✅ **Documentation Section**
- 4 doc cards (Whitepaper, Contracts, Security, Deployment)

✅ **Footer**
- Brand info
- Social links
- Navigation links
- Legal links

### 2. **Dashboard** (`dashboard.html`)

✅ **Sidebar Navigation**
- Overview
- Stake
- Rewards
- History
- Settings

✅ **Overview Section**
- 4 stat cards (Total Staked, Pending, Earned, APY)
- Rewards chart (Chart.js)
- Quick actions

✅ **Stake Section**
- Stake form dengan MAX button
- Estimated reward calculator
- Staking stats display

✅ **Rewards Section**
- Claimable rewards display
- Rewards breakdown
- Claim button
- Rewards info

✅ **History Section**
- Transaction history table
- Filter by type
- Search functionality

✅ **Settings Section**
- Network settings
- Notification toggles
- Disconnect wallet
- Danger zone

### 3. **Documentation** (`docs.html`)

✅ **Sidebar**
- Search box
- Navigation sections
- Active state highlighting

✅ **Content Sections**
- Introduction
- Quickstart
- Smart Contracts (Token, Staking, Timelock)
- Deployment (Testnet, Mainnet)
- Security (Audit, Emergency)
- API Reference

✅ **Features**
- Code syntax highlighting (Highlight.js)
- Copy code buttons
- Responsive tables
- Alert boxes (Info, Warning)

---

## 🚀 Cara Menjalankan

### Metode 1: Menggunakan Script (Windows)

**Cara termudah untuk Windows:**

```batch
# Buka folder website
cd website

# Jalankan script
start-server.bat
```

Browser akan terbuka otomatis di `http://localhost:8080`

### Metode 2: Python HTTP Server

```bash
# Buka terminal/command prompt
cd website

# Jalankan server Python
python -m http.server 8080

# Buka browser
http://localhost:8080
```

### Metode 3: Node.js http-server

```bash
# Install http-server (jika belum)
npm install -g http-server

# Buka folder website
cd website

# Jalankan server
npx http-server -p 8080

# Buka browser
http://localhost:8080
```

### Metode 4: VS Code Live Server

1. Install extension "Live Server" di VS Code
2. Buka file `index.html`
3. Klik kanan → "Open with Live Server"
4. Browser akan terbuka otomatis

---

## ⚙️ Konfigurasi

### 1. Update Contract Addresses

File: `js/web3.js`

```javascript
const CONTRACT_ADDRESSES = {
    mainnet: {
        token: "0x...",      // Ganti dengan address token Anda
        staking: "0x..."      // Ganti dengan address staking Anda
    },
    sepolia: {
        token: "0x...",      // Address testnet
        staking: "0x..."
    }
};
```

**Cara mendapatkan address:**
1. Deploy kontrak (lihat `MAINNET_DEPLOYMENT_STEPS.md`)
2. Copy address dari output deployment
3. Paste ke dalam `web3.js`

### 2. Update Network Configuration

File: `js/web3.js`

```javascript
// Tambahkan network lain jika perlu
const CONTRACT_ADDRESSES = {
    // ... existing config
    bsc: {
        token: "0x...",
        staking: "0x..."
    },
    polygon: {
        token: "0x...",
        staking: "0x..."
    }
};
```

### 3. Customize API Keys (Optional)

Untuk analytics atau layanan lain, tambahkan di `index.html`:

```html
<script>
// Google Analytics
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 🎨 Customisasi

### 1. Ganti Warna Brand

File: `css/style.css`

```css
:root {
    /* Warna Utama */
    --primary: #6366f1;        /* Ganti dengan warna brand Anda */
    --primary-dark: #4f46e5;
    --primary-light: #818cf8;
    
    /* Warna Sekunder */
    --secondary: #0ea5e9;
    --accent: #10b981;
    
    /* Gradient */
    --gradient-primary: linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%);
}
```

### 2. Ganti Font

File: `index.html` (head section)

```html
<!-- Ganti Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

File: `css/style.css`

```css
body {
    font-family: 'Poppins', sans-serif;  /* Ganti font */
}
```

### 3. Ganti Logo

File: `index.html`

```html
<div class="logo">
    <!-- Ganti icon dengan logo image -->
    <img src="logo.png" alt="Unifast Logo" height="40">
    <span>Unifast</span>
</div>
```

### 4. Update Konten

Edit langsung di file HTML:

```html
<!-- Hero Section -->
<h1 class="hero-title">
    Earn Passive Income with
    <span class="gradient-text">Your Project Name</span>
</h1>
```

---

## 🌐 Deployment

### Deploy ke Netlify

**Cara 1: Drag & Drop**

1. Buka https://app.netlify.com/drop
2. Drag folder `website` ke area yang ditentukan
3. Site akan langsung online

**Cara 2: Netlify CLI**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd website
netlify deploy --prod
```

### Deploy ke Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
cd website
vercel --prod
```

### Deploy ke GitHub Pages

1. **Push ke GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/username/repo.git
   git push -u origin main
   ```

2. **Enable GitHub Pages:**
   - Buka repository di GitHub
   - Settings → Pages
   - Source: Deploy from branch
   - Branch: main
   - Folder: /website
   - Save

3. **Akses website:**
   `https://username.github.io/repo`

### Deploy ke Hosting Sendiri

**Via FTP:**

1. Upload semua file di folder `website` ke server
2. Pastikan file `index.html` di root directory
3. Akses domain Anda

**Via cPanel:**

1. Login ke cPanel
2. File Manager → public_html
3. Upload semua file website
4. Extract jika dalam format zip

---

## 🔧 Troubleshooting

### Wallet Tidak Bisa Connect

**Masalah:** MetaMask tidak terdeteksi

**Solusi:**
1. Install MetaMask extension di browser
2. Refresh halaman
3. Pastikan network sesuai (Mainnet/Sepolia)

### Kontrak Tidak Berfungsi

**Masalah:** Contract address salah

**Solusi:**
1. Cek contract address di `js/web3.js`
2. Pastikan network di MetaMask sesuai
3. Verify kontrak di Etherscan

### Styles Tidak Load

**Masalah:** File CSS tidak ditemukan

**Solusi:**
1. Cek path file CSS di HTML
2. Pastikan struktur folder benar
3. Clear browser cache (Ctrl + Shift + Delete)

### Server Tidak Jalan

**Masalah:** Port sudah digunakan

**Solusi:**
```bash
# Ganti port
python -m http.server 3000
# atau
npx http-server -p 3000
```

---

## 📱 Responsive Testing

Test website di berbagai device:

**Chrome DevTools:**
1. Buka website di Chrome
2. Klik kanan → Inspect
3. Toggle Device Toolbar (Ctrl + Shift + M)
4. Pilih device: iPhone, iPad, dll

**Breakpoints:**
- Desktop: > 1024px
- Tablet: 768px - 1024px
- Mobile: < 768px

---

## 📊 Analytics Integration

### Google Analytics

```html
<!-- Tambahkan di index.html, sebelum </head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Hotjar

```html
<!-- Hotjar Tracking Code -->
<script>
    (function(h,o,t,j,a,r){
        h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
        h._hjSettings={hjid:YOUR_HOTJAR_ID,hjsv:6};
        a=o.getElementsByTagName('head')[0];
        r=o.createElement('script');r.async=1;
        r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
        a.appendChild(r);
    })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
</script>
```

---

## 🔐 Security Best Practices

### 1. Content Security Policy

Tambahkan di `.htaccess` (Apache) atau server config:

```apache
Header set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' fonts.googleapis.com; font-src fonts.gstatic.com;"
```

### 2. HTTPS Enforcement

Pastikan menggunakan HTTPS di production:

```javascript
// Redirect HTTP to HTTPS
if (window.location.protocol !== 'https:') {
    window.location.protocol = 'https:';
}
```

### 3. Private Key Security

**JANGAN PERNAH:**
- Store private keys di client-side code
- Commit `.env` file ke Git
- Share private keys via email/chat

**GUNAKAN:**
- MetaMask atau wallet lain untuk user
- Multi-sig untuk admin operations
- Environment variables untuk server config

---

## 📈 Performance Optimization

### 1. Minify Files

```bash
# Install terser untuk JS minification
npm install -g terser

# Minify JavaScript
terser js/web3.js -o js/web3.min.js
```

### 2. Image Optimization

```bash
# Install sharp
npm install -g sharp-cli

# Compress images
sharp logo.png -o logo-optimized.png --quality 80
```

### 3. Enable Gzip Compression

`.htaccess` (Apache):

```apache
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css application/javascript
</IfModule>
```

---

## ✅ Pre-Launch Checklist

Sebelum deploy ke production:

- [ ] Contract addresses updated
- [ ] All links working
- [ ] Mobile responsive tested
- [ ] Cross-browser tested
- [ ] Analytics installed
- [ ] SSL certificate active
- [ ] 404 page created
- [ ] Favicon added
- [ ] Meta tags optimized
- [ ] Social sharing images

---

## 📞 Support & Resources

### Documentation
- `website/README.md` - English documentation
- `website/PANDUAN_WEBSITE.md` - Indonesian documentation
- `docs/PRODUCTION_DEPLOYMENT_GUIDE.md` - Deployment guide

### External Resources
- [Ethers.js Documentation](https://docs.ethers.org/)
- [Chart.js Documentation](https://www.chartjs.org/)
- [MetaMask Developer Docs](https://docs.metamask.io/)

### Contact
- Email: support@unifast.example
- Discord: [Link]
- Twitter: [@Unifast]

---

**Version:** 1.0.0  
**Last Updated:** February 19, 2026  
**Status:** ✅ Production Ready

---

*Website ini dibuat untuk Unifast Blockchain - Secure Staking Platform*
