# 🚀 Free Deployment Guide - Unifast Blockchain V2

**Deploy website Anda secara GRATIS dalam 5 menit!**

---

## 📋 Pilihan Platform Gratis

### ✅ **Rekomendasi Utama:**

| Platform | Speed | Ease | Features | Best For |
|----------|-------|------|----------|----------|
| **Vercel** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Excellent | Production |
| **Netlify** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | Excellent | Production |
| **GitHub Pages** | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Good | Simple sites |
| **Cloudflare Pages** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | Excellent | Global CDN |

---

## 🎯 **OPTION 1: Vercel (PALING MUDAH)**

### **Keuntungan:**
- ✅ Deploy dalam 2 menit
- ✅ HTTPS otomatis
- ✅ Custom domain gratis
- ✅ Auto-deploy dari GitHub
- ✅ Analytics gratis

### **Langkah Deploy:**

#### **Step 1: Push ke GitHub**

```bash
# Di folder project
cd c:\Users\Yana Supriatna\OneDrive\Desktop\belajar\unifast_blockchain_solidity

# Initialize git (jika belum)
git init
git add .
git commit -m "Initial commit - Unifast V2"

# Buat repository di GitHub, lalu:
git remote add origin https://github.com/YOUR_USERNAME/unifast-v2.git
git branch -M main
git push -u origin main
```

#### **Step 2: Deploy ke Vercel**

1. **Buka:** https://vercel.com
2. **Sign up** dengan GitHub
3. **Click "New Project"**
4. **Import** repository `unifast-v2`
5. **Configure Project:**
   ```
   Framework Preset: Other
   Root Directory: website
   Build Command: (kosongkan)
   Output Directory: (kosongkan)
   ```
6. **Click "Deploy"**

#### **Step 3: Selesai!**

Vercel akan memberikan URL:
```
https://unifast-v2.vercel.app
```

---

## 🎯 **OPTION 2: Netlify (ALTERNATIF BAGUS)**

### **Keuntungan:**
- ✅ Drag & drop deploy
- ✅ Form handling gratis
- ✅ Functions (serverless)
- ✅ Split testing

### **Langkah Deploy:**

#### **Cara A: Drag & Drop (Paling Cepat)**

1. **Buka:** https://app.netlify.com/drop
2. **Drag folder** `website` ke area yang ditentukan
3. **Done!** Website langsung online

URL: `https://random-name.netlify.app`

#### **Cara B: Via GitHub (Recommended)**

1. **Buka:** https://app.netlify.com
2. **Sign up** dengan GitHub
3. **Click "Add new site"** → "Import an existing project"
4. **Connect to GitHub**
5. **Pilih repository** `unifast-v2`
6. **Build settings:**
   ```
   Base directory: website
   Build command: (kosongkan)
   Publish directory: website
   ```
7. **Click "Deploy site"**

---

## 🎯 **OPTION 3: GitHub Pages**

### **Keuntungan:**
- ✅ Terintegrasi dengan GitHub
- ✅ Custom domain gratis
- ✅ HTTPS otomatis

### **Langkah Deploy:**

#### **Step 1: Pastikan di Folder Website**

```bash
cd website
```

#### **Step 2: Buat Branch gh-pages**

```bash
git checkout -b gh-pages
git push origin gh-pages
```

#### **Step 3: Enable GitHub Pages**

1. **Buka** repository di GitHub
2. **Settings** → **Pages**
3. **Source:** Deploy from branch
4. **Branch:** gh-pages
5. **Folder:** / (root)
6. **Save**

URL: `https://YOUR_USERNAME.github.io/unifast-v2/`

---

## 🎯 **OPTION 4: Cloudflare Pages**

### **Keuntungan:**
- ✅ CDN global tercepat
- ✅ Unlimited bandwidth
- ✅ Analytics gratis
- ✅ Preview deployments

### **Langkah Deploy:**

1. **Buka:** https://pages.cloudflare.com
2. **Sign up** dengan GitHub
3. **Click "Create a project"**
4. **Connect to GitHub**
5. **Pilih repository** `unifast-v2`
6. **Build settings:**
   ```
   Production branch: main
   Build command: (kosongkan)
   Build output directory: website
   ```
7. **Click "Save and Deploy"**

---

## ⚠️ **PENTING: Update Contract Addresses**

Sebelum deploy, **WAJIB update** contract addresses di `website/js/web3-v2.js`:

```javascript
const CONTRACT_ADDRESSES = {
    sepolia: {
        token: '0xYOUR_TOKEN_ADDRESS',      // Update ini
        staking: '0xYOUR_STAKING_ADDRESS'   // Update ini
    },
    mainnet: {
        token: '0xYOUR_TOKEN_ADDRESS',      // Update ini
        staking: '0xYOUR_STAKING_ADDRESS'   // Update ini
    }
};
```

---

## 🔧 **Setup File Konfigurasi**

### **Untuk Vercel/Netlify:**

Buat file `vercel.json` di root folder:

```json
{
  "version": 2,
  "public": true,
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/website/$1"
    }
  ]
}
```

### **Atau `netlify.toml`:**

```toml
[build]
  publish = "website"

[[redirects]]
  from = "/*"
  to = "/index-v2.html"
  status = 200
```

---

## 📝 **Checklist Sebelum Deploy**

### **Wajib:**
- [ ] Update contract addresses di `web3-v2.js`
- [ ] Test semua fitur di localhost
- [ ] Hapus file yang tidak perlu
- [ ] Pastikan semua link bekerja
- [ ] Test responsive design

### **Recommended:**
- [ ] Optimize images (compress)
- [ ] Minify CSS/JS (optional)
- [ ] Add favicon
- [ ] Add meta tags untuk SEO
- [ ] Setup Google Analytics (optional)

---

## 🎨 **Custom Domain (Gratis)**

### **Dengan Vercel/Netlify:**

1. **Beli domain** di Namecheap/Google Domains (~$10/tahun)
2. **Di dashboard Vercel/Netlify:**
   - Settings → Domains
   - Add custom domain
3. **Setup DNS** di provider domain:
   ```
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com (Vercel)
   Value: your-site.netlify.app (Netlify)
   ```

---

## 📊 **Monitoring & Analytics**

### **Vercel Analytics (Gratis):**
- Real-time traffic
- Performance metrics
- Core Web Vitals

### **Google Analytics:**

Tambahkan di `index-v2.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## 🔒 **Security Best Practices**

### **Environment Variables:**

Untuk sensitive data, gunakan environment variables:

**Vercel:**
```
Settings → Environment Variables
Add: REACT_APP_CONTRACT_ADDRESS=0x...
```

**Netlify:**
```
Site settings → Build & deploy → Environment
Add: CONTRACT_ADDRESS=0x...
```

### **Content Security Policy:**

Tambahkan meta tag di `<head>`:

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; 
               style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; 
               font-src https://fonts.gstatic.com;">
```

---

## 🚀 **Auto-Deploy Workflow**

### **Setup CI/CD:**

Setiap kali push ke GitHub, website auto-deploy!

```bash
# Buat perubahan
# Edit file di website/

git add .
git commit -m "Update staking UI"
git push origin main

# Vercel/Netlify akan auto-deploy!
```

---

## 📱 **Post-Deploy Testing**

### **Test di Production:**

1. ✅ Connect wallet
2. ✅ Stake tokens
3. ✅ Claim rewards
4. ✅ View dashboard
5. ✅ Test on mobile
6. ✅ Test on different browsers

### **Performance Check:**

- **Vercel:** Analytics dashboard
- **Google:** https://pagespeed.web.dev
- **Target:** Score > 90

---

## 🆘 **Troubleshooting**

### **Problem: Website tidak muncul**

**Solution:**
```bash
# Pastikan file index.html ada
ls website/index-v2.html

# Rename jika perlu
mv website/index-v2.html website/index.html
```

### **Problem: MetaMask tidak connect**

**Solution:**
- Pastikan HTTPS (bukan HTTP)
- Check contract addresses
- Clear browser cache

### **Problem: CSS tidak load**

**Solution:**
- Check path di HTML (harus relatif)
- Pastikan file CSS ada di folder css/

---

## 💡 **Tips & Tricks**

### **1. Preview Deployments:**

Vercel/Netlify auto-create preview URL untuk setiap commit:
```
https://pr-123-unifast-v2.vercel.app
```

### **2. Rollback:**

Deploy sebelumnya tersimpan, bisa rollback kapan saja!

### **3. Environment Variables:**

Gunakan untuk different addresses per network:
```
VITE_CONTRACT_ADDRESS_SEPOLIA=0x...
VITE_CONTRACT_ADDRESS_MAINNET=0x...
```

### **4. Redirects:**

Setup redirect dari root ke V2:

**Vercel (`vercel.json`):**
```json
{
  "rewrites": [
    { "source": "/", "destination": "/website/index-v2.html" }
  ]
}
```

---

## 📈 **Recommended Deployment Order**

### **Phase 1: Testing (Sekarang)**
1. Deploy ke Vercel (development URL)
2. Test semua fitur
3. Fix bugs

### **Phase 2: Testnet (1-2 minggu)**
1. Update dengan Sepolia contract addresses
2. Deploy update
3. Community testing

### **Phase 3: Production (Setelah audit)**
1. Update dengan mainnet addresses
2. Final deploy
3. Launch!

---

## 🎯 **Quick Deploy Command (Netlify CLI)**

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
cd website
netlify deploy --prod
```

---

## ✅ **Summary**

### **Tercepat (2 menit):**
```
1. Buka vercel.com
2. Import GitHub repo
3. Deploy!
```

### **Termudah (5 menit):**
```
1. Push ke GitHub
2. Connect Netlify/Vercel
3. Configure & Deploy
```

### **Best Practice:**
```
1. GitHub → Vercel (auto-deploy)
2. Custom domain
3. HTTPS enabled
4. Analytics setup
```

---

## 📞 **Need Help?**

- **Vercel Docs:** https://vercel.com/docs
- **Netlify Docs:** https://docs.netlify.com
- **GitHub Pages:** https://pages.github.com

---

**Ready to deploy? Let's go! 🚀**

---

© 2026 Unifast Blockchain. All rights reserved.
