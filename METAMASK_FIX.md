# 🔧 METAMASK TIDAK BISA CONNECT - Troubleshooting Guide

**Date:** February 20, 2026  
**Issue:** Website tidak bisa connect ke MetaMask

---

## 🔍 **DIAGNOSTIC TOOL:**

**Buka halaman diagnostik:**
```
http://localhost:8080/diagnostic.html
```

Halaman ini akan:
- ✅ Cek apakah MetaMask terinstall
- ✅ Cek window.ethereum
- ✅ Cek ethers.js loaded
- ✅ Test koneksi
- ✅ Berikan solusi spesifik

---

## ❌ **PENYEBAB UMUM & SOLUSI:**

### **1. MetaMask Belum Terinstall**

**Gejala:**
- Tombol "Connect Wallet" tidak muncul
- Tidak ada response saat klik connect
- Console error: "window.ethereum is undefined"

**Solusi:**
1. **Install MetaMask:** https://metamask.io/download/
2. Pilih browser Anda (Chrome, Firefox, Brave, Edge)
3. Add extension
4. Create/Import wallet
5. **Refresh halaman**

---

### **2. MetaMask Locked**

**Gejala:**
- MetaMask icon ada di browser
- Tapi tidak ada popup saat klik connect
- Console: "MetaMask is locked"

**Solusi:**
1. **Klik icon MetaMask** di browser
2. **Unlock** dengan password Anda
3. **Klik connect** lagi di website

---

### **3. Popup Blocker Aktif**

**Gejala:**
- MetaMask terinstall
- Unlock sudah done
- Tapi popup tidak muncul

**Solusi:**
1. **Check popup blocker** di browser (icon di address bar)
2. **Allow popup** untuk localhost:8080
3. **Refresh** halaman
4. **Try again**

---

### **4. Wrong Network**

**Gejala:**
- Connect berhasil
- Tapi error saat transaksi
- Console: "Wrong network"

**Solusi:**
1. **Buka MetaMask**
2. **Klik network dropdown** (di atas)
3. **Pilih "Sepolia Test Network"**
4. Jika tidak ada, **Add Network:**
   ```
   Network Name: Sepolia
   RPC URL: https://rpc.sepolia.org
   Chain ID: 11155111
   Symbol: ETH
   ```

---

### **5. Ethers.js Not Loaded**

**Gejala:**
- Console error: "ethers is not defined"
- Connect button tidak berfungsi

**Solusi:**
1. **Check internet connection**
2. **Refresh halaman** (Ctrl + F5)
3. **Check CDN** di browser DevTools (F12 → Network tab)
4. Jika CDN blocked, **gunakan local copy**

---

### **6. Server Tidak Running**

**Gejala:**
- Browser error: "ERR_CONNECTION_REFUSED"
- Halaman tidak bisa dibuka

**Solusi:**
```bash
# 1. Buka Command Prompt
cd "c:\Users\Yana Supriatna\OneDrive\Desktop\belajar\unifast_blockchain_solidity\website"

# 2. Jalankan server
python -m http.server 8080

# 3. JANGAN tutup Command Prompt!
# 4. Buka: http://localhost:8080
```

---

### **7. User Rejected Connection**

**Gejala:**
- MetaMask popup muncul
- Klik "Reject" atau close popup
- Console: "User rejected connection" (error code 4001)

**Solusi:**
1. **Klik connect** lagi
2. Saat MetaMask popup muncul, **klik "Connect"**
3. **Jangan close popup** terlalu cepat

---

### **8. Multiple Wallets Conflict**

**Gejala:**
- Ada multiple wallet extensions (MetaMask, WalletConnect, dll)
- Error: "Multiple providers detected"

**Solusi:**
1. **Disable wallet extensions lain** sementara
2. **Hanya aktifkan MetaMask**
3. **Refresh** halaman
4. **Connect** lagi

---

## 🛠️ **STEP-BY-STEP DEBUGGING:**

### **Step 1: Check MetaMask Installation**

```javascript
// Buka Console (F12)
console.log(typeof window.ethereum);
// Expected: "object"
// If "undefined" → MetaMask not installed
```

### **Step 2: Check Ethers.js**

```javascript
console.log(typeof ethers);
// Expected: "object"
// If "undefined" → Ethers.js not loaded
```

### **Step 3: Check Provider**

```javascript
if (typeof window.ethereum !== 'undefined') {
    console.log('MetaMask detected!');
    const provider = new ethers.providers.Web3Provider(window.ethereum);
    provider.getNetwork().then(network => {
        console.log('Network:', network.name);
    });
}
```

### **Step 4: Test Connection**

```javascript
async function test() {
    try {
        const accounts = await window.ethereum.request({ 
            method: 'eth_requestAccounts' 
        });
        console.log('Connected:', accounts[0]);
    } catch (error) {
        console.error('Error:', error);
    }
}
test();
```

---

## 🚨 **QUICK FIXES:**

### **Fix 1: Hard Refresh**
```
Ctrl + Shift + R (Windows)
Cmd + Shift + R (Mac)
```

### **Fix 2: Clear Cache**
```
1. Ctrl + Shift + Delete
2. Select "Cached images and files"
3. Clear data
4. Refresh
```

### **Fix 3: Reinstall MetaMask**
```
1. Remove extension
2. Restart browser
3. Install again from https://metamask.io
4. Import wallet
5. Try connect
```

### **Fix 4: Use Incognito**
```
1. Ctrl + Shift + N (Chrome)
2. Enable MetaMask in incognito
3. Open localhost:8080
4. Test connect
```

---

## 📊 **COMMON ERROR CODES:**

| Error Code | Meaning | Solution |
|------------|---------|----------|
| **4001** | User rejected | Ask user to click "Connect" |
| **4100** | Unauthorized | Call eth_requestAccounts first |
| **4200** | Unsupported method | Check method name |
| **4900** | Disconnected | Reconnect wallet |
| **4901** | Wrong chain | Switch to correct network |
| **4902** | Unknown chain | Add network to MetaMask |

---

## 🔧 **BROWSER-SPECIFIC FIXES:**

### **Chrome:**
```
1. chrome://extensions/
2. Find MetaMask
3. Toggle "Allow in Incognito" if needed
4. Reload extension
```

### **Firefox:**
```
1. about:addons
2. Find MetaMask
3. Click "Manage"
4. Toggle "Run in Private Windows"
```

### **Brave:**
```
1. brave://extensions/
2. Find MetaMask
3. Enable "Allow in Private"
4. Check Brave Shields not blocking
```

### **Edge:**
```
1. edge://extensions/
2. Find MetaMask
3. Enable "Allow in InPrivate"
```

---

## ✅ **VERIFICATION CHECKLIST:**

Setelah fix, check semua ini:

- [ ] MetaMask extension terinstall
- [ ] MetaMask unlocked
- [ ] Icon MetaMask ada di browser
- [ ] Klik "Connect Wallet" di website
- [ ] MetaMask popup muncul
- [ ] Klik "Connect" di popup
- [ ] Address wallet muncul di website
- [ ] Balance muncul (jika ada ETH)
- [ ] Console tidak ada error

---

## 🆘 **STILL HAVING ISSUES?**

### **Contact Support:**

1. **Screenshot error** dari console (F12)
2. **Copy error message** lengkap
3. **Check diagnostic page:** http://localhost:8080/diagnostic.html
4. **Share:**
   - Browser version
   - MetaMask version
   - Error message
   - Screenshot

---

## 📝 **DEBUG MODE:**

Enable detailed logging di website:

**Edit `website/js/app.js`:**
```javascript
// Add at the top
window.DEBUG = true;

// This will enable detailed console logging
```

**Then refresh page and check console (F12) for detailed logs.**

---

**Last Updated:** February 20, 2026  
**Version:** 1.0.0

---

**🎯 START HERE:**
1. Buka: http://localhost:8080/diagnostic.html
2. Follow instructions di halaman
3. Jika masih error, check troubleshooting di atas

**Good luck! 🚀**
