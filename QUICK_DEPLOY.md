# 🚀 Quick Deploy - 5 Menit Online!

**Panduan super cepat untuk deploy website Unifast V2 secara GRATIS!**

---

## ⚡ **PILIH SALAH SATU:**

### **A. Vercel (PALING RECOMMENDED)** ⭐⭐⭐⭐⭐

**Klik link ini dan ikuti langkah di bawah:**

👉 **https://vercel.com/new**

1. **Sign in dengan GitHub** (buat akun jika belum punya)
2. **Click "Add New Project"**
3. **Import repository GitHub kamu** (pilih `unifast-v2`)
4. **Settings:**
   - **Framework Preset:** Other
   - **Root Directory:** `website`
   - **Build Command:** (kosongkan)
5. **Click "Deploy"**
6. **DONE!** 🎉

**URL kamu:** `https://unifast-v2.vercel.app`

---

### **B. Netlify (ALTERNATIF BAGUS)** ⭐⭐⭐⭐⭐

**Klik link ini:**

👉 **https://app.netlify.com/drop**

1. **Drag & drop folder `website`** ke area yang ditentukan
2. **Tunggu upload selesai**
3. **DONE!** 🎉

**URL kamu:** `https://random-name.netlify.app`

---

### **C. GitHub Pages (JIKA SUDAH PUNYA GITHUB)** ⭐⭐⭐⭐

**Jika sudah push ke GitHub:**

1. **Buka repository** kamu di GitHub
2. **Settings → Pages**
3. **Source:** Deploy from branch
4. **Branch:** main → folder: `/website`
5. **Save**
6. **DONE!** 🎉

**URL kamu:** `https://YOUR_USERNAME.github.io/unifast-v2/`

---

## 📝 **LANGKAH PERSIAPAN (3 MENIT)**

### **1. Push ke GitHub (Jika Belum)**

```bash
# Buka terminal/command prompt
cd c:\Users\Yana Supriatna\OneDrive\Desktop\belajar\unifast_blockchain_solidity

# Initialize git
git init

# Add semua file
git add .

# Commit
git commit -m "Ready for deployment - Unifast V2"

# Buat repository di GitHub.com (nama: unifast-v2)

# Push ke GitHub
git remote add origin https://github.com/YOUR_USERNAME/unifast-v2.git
git branch -M main
git push -u origin main
```

**Selesai!** Sekarang code kamu ada di GitHub.

---

## ⚠️ **WAJIB: Update Contract Addresses**

**Sebelum deploy, EDIT file ini:**

`website/js/web3-v2.js` (baris ~30-40)

```javascript
const CONTRACT_ADDRESSES = {
    sepolia: {
        token: '0xGANTI_DENGAN_ADDRESS_TOKEN_KAMU',
        staking: '0xGANTI_DENGAN_ADDRESS_STAKING_KAMU'
    },
    mainnet: {
        token: '0xGANTI_DENGAN_ADDRESS_TOKEN_KAMU',
        staking: '0xGANTI_DENGAN_ADDRESS_STAKING_KAMU'
    },
    localhost: {
        token: '0x5FbDB2315678afecb367f032d93F642f64180aa3',
        staking: '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512'
    }
};
```

**Ganti** dengan address contract yang sudah kamu deploy!

---

## 🎯 **DEPLOY SEKARANG!**

### **Option 1: Vercel (2 Menit)**

```
1. Buka: https://vercel.com/new
2. Login dengan GitHub
3. Import repository "unifast-v2"
4. Root Directory: website
5. Click Deploy
6. DONE! ✅
```

**Hasil:** `https://unifast-v2.vercel.app`

---

### **Option 2: Netlify Drop (1 Menit)**

```
1. Buka: https://app.netlify.com/drop
2. Drag folder "website" ke browser
3. Tunggu upload
4. DONE! ✅
```

**Hasil:** `https://random-name.netlify.app`

---

### **Option 3: GitHub Pages (3 Menit)**

```
1. Push ke GitHub (lihat di atas)
2. Buka repository di GitHub
3. Settings → Pages
4. Source: Deploy from branch
5. Branch: main, Folder: /website
6. Save
7. DONE! ✅
```

**Hasil:** `https://YOUR_USERNAME.github.io/unifast-v2/`

---

## ✅ **CHECKLIST SETELAH DEPLOY**

### **Test Website:**

- [ ] Buka URL yang diberikan
- [ ] Click "Connect Wallet"
- [ ] MetaMask muncul
- [ ] Connect berhasil
- [ ] Balance muncul
- [ ] Stake form berfungsi
- [ ] Lock period selector bekerja
- [ ] Dashboard bisa diakses
- [ ] Mobile responsive

### **Jika Ada Masalah:**

1. **Check console** (F12 → Console)
2. **Check contract addresses** di `web3-v2.js`
3. **Clear cache** browser
4. **Redeploy** jika perlu

---

## 🎨 **CUSTOM DOMAIN (Optional)**

### **Punya domain? Setup gratis!**

**Di Vercel:**
```
1. Settings → Domains
2. Add domain: unifast.app (contoh)
3. Setup DNS di provider domain:
   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
4. Done!
```

**Di Netlify:**
```
1. Domain settings → Add domain
2. Masukkan domain kamu
3. Setup DNS records
4. Done!
```

---

## 📊 **ANALYTICS (Optional)**

### **Setup Google Analytics:**

Edit `website/index-v2.html`, tambahkan sebelum `</head>`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

Ganti `G-XXXXXXXXXX` dengan ID Google Analytics kamu.

---

## 🔄 **UPDATE WEBSITE**

### **Setiap Kali Ada Perubahan:**

```bash
# Edit file
# Save

git add .
git commit -m "Update staking UI"
git push origin main

# Vercel/Netlify akan AUTO-DEPLOY! ✅
```

Tidak perlu deploy manual lagi!

---

## 🆘 **TROUBLESHOOTING**

### **Problem: "Page not found"**

**Solusi:**
```bash
# Pastikan file index-v2.html ada
ls website/index-v2.html

# Atau rename jadi index.html
mv website/index-v2.html website/index.html
```

---

### **Problem: MetaMask tidak connect**

**Solusi:**
- Pastikan website menggunakan **HTTPS** (bukan HTTP)
- Check **contract addresses** di `web3-v2.js`
- Clear **browser cache**

---

### **Problem: CSS tidak muncul**

**Solusi:**
- Check **path** di HTML (harus relatif)
- Pastikan file CSS ada di folder `css/`
- Hard refresh: **Ctrl + F5**

---

### **Problem: Blank page**

**Solusi:**
1. Buka **Developer Console** (F12)
2. Lihat **error message**
3. Check **contract addresses**
4. Check **file paths**

---

## 💡 **TIPS PRO**

### **1. Preview Deployments**

Vercel/Netlify otomatis buat **preview URL** untuk setiap commit:

```
https://pr-123-unifast-v2.vercel.app
```

Bisa test perubahan sebelum merge ke main!

---

### **2. Environment Variables**

Untuk sensitive data:

**Vercel:**
```
Settings → Environment Variables
Add: CONTRACT_ADDRESS=0x...
```

**Netlify:**
```
Site settings → Environment variables
Add: CONTRACT_ADDRESS=0x...
```

---

### **3. Rollback**

Deploy sebelumnya tersimpan! Bisa rollback kapan saja:

**Vercel:** Deployments → Click deploy lama → Redeploy
**Netlify:** Deploys → Click deploy lama → Publish

---

## 📈 **NEXT STEPS**

Setelah deploy:

1. ✅ **Test semua fitur** di production
2. ✅ **Share URL** ke team/community
3. ✅ **Setup custom domain** (optional)
4. ✅ **Add analytics** (optional)
5. ✅ **Monitor performance**

---

## 🎉 **KAMU SUDAH ONLINE!**

**Selamat!** Website Unifast V2 kamu sudah live! 🚀

**URL:** `https://unifast-v2.vercel.app` (atau Netlify/GitHub Pages)

---

## 📞 **BUTUH BANTUAN?**

- **Vercel Docs:** https://vercel.com/docs
- **Netlify Docs:** https://docs.netlify.com
- **GitHub Pages:** https://pages.github.com

---

**Happy Deploying! 🚀**

---

© 2026 Unifast Blockchain. All rights reserved.
