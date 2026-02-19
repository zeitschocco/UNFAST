# 🔧 Troubleshooting - MetaMask Connection Issues

## ⚠️ PENTING: Website Harus Dijalankan Melalui Server

**Website TIDAK BISA dibuka langsung dari file HTML!**

### ❌ Cara yang SALAH:
```
file:///c:/Users/.../website/index.html  // TIDAK AKAN BERFUNGSI!
```

### ✅ Cara yang BENAR:

**Metode 1: Menggunakan Script (Recommended)**
```batch
cd website
start-server.bat
```

**Metode 2: Python**
```bash
cd website
python -m http.server 8080
# Buka: http://localhost:8080
```

**Metode 3: Node.js**
```bash
cd website
npx http-server -p 8080
# Buka: http://localhost:8080
```

---

## 🦊 Test MetaMask Connection

### File Test Khusus

Saya sudah membuat file test khusus untuk MetaMask:

**Buka:** `http://localhost:8080/test-metamask.html`

File ini akan menampilkan:
- ✅ Status MetaMask installation
- ✅ Wallet connection status
- ✅ Address dan network
- ✅ Balance
- ✅ Activity log

---

## 🐛 Common Issues & Solutions

### Issue 1: "MetaMask is not installed"

**Penyebab:**
- MetaMask extension tidak terinstall
- Extension disabled
- Browser tidak support Web3

**Solusi:**
1. Install MetaMask: https://metamask.io/download/
2. Pilih browser Anda (Chrome, Firefox, Brave, Edge)
3. Add extension ke browser
4. Create/Import wallet
5. Refresh halaman

---

### Issue 2: Tidak Ada Prompt MetaMask

**Penyebab:**
- MetaMask locked (perlu unlock)
- Popup blocker aktif
- Console error

**Solusi:**
1. Klik icon MetaMask di browser
2. Unlock dengan password Anda
3. Disable popup blocker untuk localhost
4. Buka Developer Console (F12)
5. Lihat error message

---

### Issue 3: "Connection Rejected"

**Penyebab:**
- Anda klik "Reject" di MetaMask popup
- Timeout

**Solusi:**
1. Klik tombol "Connect Wallet" lagi
2. Pastikan klik "Connect" di MetaMask popup
3. Jangan close popup terlalu cepat

---

### Issue 4: "Wrong Network"

**Penyebab:**
- MetaMask di network yang salah
- Contract address tidak match network

**Solusi:**
1. Buka MetaMask
2. Klik network dropdown di atas
3. Pilih network yang sesuai:
   - **Ethereum Mainnet** - untuk production
   - **Sepolia Testnet** - untuk testing
4. Refresh halaman

---

### Issue 5: "Contract Not Initialized"

**Penyebab:**
- Contract address belum di-set di `js/web3.js`
- Contracts belum di-deploy

**Solusi:**

1. **Deploy contracts dulu:**
   ```bash
   npx hardhat run scripts/deploy-production.js --network sepolia
   ```

2. **Copy contract addresses dari output**

3. **Update `website/js/web3.js`:**
   ```javascript
   const CONTRACT_ADDRESSES = {
       sepolia: {
           token: "0x1234567890...",  // Ganti dengan address asli
           staking: "0xabcdef..."    // Ganti dengan address asli
       }
   };
   ```

4. **Refresh website**

---

### Issue 6: "CORS Error"

**Penyebab:**
- Website dibuka dari file:// protocol
- Server tidak jalan

**Solusi:**
```bash
# PASTIKAN server jalan
cd website
python -m http.server 8080

# Buka dari: http://localhost:8080
# BUKAN dari: file:///...
```

---

### Issue 7: "ethers is not defined"

**Penyebab:**
- Ethers.js CDN tidak ter-load
- Internet connection issue

**Solusi:**

1. **Cek internet connection**

2. **Manual download ethers.js:**
   - Download dari: https://cdnjs.cloudflare.com/ajax/libs/ethers/5.7.2/ethers.umd.min.js
   - Simpan di `website/js/ethers.min.js`
   - Update `index.html`:
     ```html
     <script src="js/ethers.min.js"></script>
     ```

---

## 📝 Step-by-Step Testing

### 1. Install MetaMask

```
1. Buka https://metamask.io
2. Klik "Download"
3. Pilih browser (Chrome/Firefox/Brave)
4. Add extension
5. Set password
6. Backup seed phrase (PENTING!)
```

### 2. Jalankan Server

```bash
cd website
python -m http.server 8080
```

### 3. Test Connection

```
1. Buka http://localhost:8080/test-metamask.html
2. Klik "Connect Wallet"
3. Approve di MetaMask
4. Lihat status menjadi "Connected"
```

### 4. Cek Console

```
1. Tekan F12
2. Tab Console
3. Lihat log:
   ✅ MetaMask detected!
   ✅ Wallet connected: 0x...
   📡 Chain ID: 11155111
```

---

## 🔍 Debug Mode

### Enable Debug Logging

Buka Developer Console (F12) dan jalankan:

```javascript
// Enable detailed logging
window.DEBUG = true;
console.log('Debug mode enabled');
```

### Check MetaMask Status

Jalankan di console:

```javascript
// Check if MetaMask is installed
console.log('MetaMask installed:', typeof window.ethereum !== 'undefined');

// Check if connected
ethereum.request({ method: 'eth_accounts' })
  .then(accounts => console.log('Connected accounts:', accounts));
```

---

## 📞 Masih Bermasalah?

### 1. Cek Browser Compatibility

✅ Supported:
- Chrome 90+
- Firefox 88+
- Brave 1.25+
- Edge 90+

❌ Not Supported:
- Safari (perlu extension khusus)
- Internet Explorer

### 2. Clear Cache

```
1. Ctrl + Shift + Delete
2. Pilih "Cached images and files"
3. Clear data
4. Refresh halaman (Ctrl + F5)
```

### 3. Disable Extension Lain

Beberapa extension bisa conflict:
- Ad blockers
- Privacy badgers
- VPN extensions

**Test dengan Incognito Mode:**
```
1. Ctrl + Shift + N (Chrome)
2. Enable MetaMask extension
3. Buka http://localhost:8080
```

---

## ✅ Checklist

Sebelum deploy contracts:

- [ ] MetaMask installed dan unlocked
- [ ] Server running (http://localhost:8080)
- [ ] Test MetaMask connection berhasil
- [ ] Contracts deployed
- [ ] Contract addresses updated di `web3.js`
- [ ] Network sesuai (Mainnet/Sepolia)
- [ ] Console tidak ada error

---

## 🎯 Quick Test

**Test ini HARUS berhasil sebelum lanjut:**

```bash
# 1. Start server
cd website
python -m http.server 8080

# 2. Buka test page
http://localhost:8080/test-metamask.html

# 3. Connect wallet
# - Klik "Connect Wallet"
# - Approve di MetaMask
# - Status harus "Connected"
```

Jika test ini berhasil, website utama juga akan berfungsi!

---

**Last Updated:** February 19, 2026  
**Version:** 1.0.0
