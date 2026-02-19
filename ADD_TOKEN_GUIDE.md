# 🪙 Cara Menambahkan Token UNF ke MetaMask

**Panduan Lengkap Menambahkan Unifast Token (UNF) ke MetaMask Wallet**

---

## 📋 **Prerequisites**

Sebelum menambahkan token, pastikan:

- ✅ MetaMask sudah terinstall di browser
- ✅ Wallet sudah dibuat/unlocked
- ✅ Berada di network yang benar (Ethereum Mainnet atau Sepolia Testnet)
- ✅ Contract address token sudah ada (setelah deployment)

---

## 🎯 **Metode 1: Otomatis via Website (Recommended)**

### **Setelah Deploy Contracts:**

1. **Buka website Unifast:**
   ```
   http://localhost:8080
   ```

2. **Connect Wallet:**
   - Klik "Connect Wallet"
   - Approve di MetaMask

3. **Klik "Add UNF Token":**
   - Tombol akan muncul di dashboard
   - MetaMask popup akan muncul
   - Klik "Add Token"
   - Konfirmasi "Confirm"

4. **Selesai!**
   - Token UNF akan muncul di MetaMask
   - Balance akan terlihat

---

## 🔧 **Metode 2: Manual (Tanpa Website)**

### **Step 1: Dapatkan Contract Address**

Setelah deploy contract, Anda akan mendapat:

```
✅ UnifastToken deployed: 0x1234567890abcdef...
```

**Copy address ini!**

### **Step 2: Buka MetaMask**

1. **Klik icon MetaMask** di browser
2. **Unlock wallet** dengan password Anda
3. **Pilih network** yang sesuai:
   - Ethereum Mainnet (untuk production)
   - Sepolia Testnet (untuk testing)

### **Step 3: Add Token**

1. **Scroll ke bawah**
2. **Klik "Import tokens"**
3. **Pilih "Custom Token"**

### **Step 4: Masukkan Contract Address**

1. **Paste contract address** di field "Token Contract Address"
   ```
   0x1234567890abcdef... (address dari deployment)
   ```

2. **Token Details akan auto-fill:**
   - Token Symbol: **UNF**
   - Token Decimal: **18**
   - Total Supply: **Akan muncul otomatis**

3. **Jika tidak auto-fill, masukkan manual:**
   ```
   Token Symbol: UNF
   Token Decimals: 18
   ```

### **Step 5: Konfirmasi**

1. **Klik "Next"**
2. **Review token details:**
   - Token Name: Unifast Token
   - Symbol: UNF
   - Decimals: 18

3. **Klik "Import Tokens"**
4. **Klik "Confirm"**

### **Step 6: Selesai!**

✅ Token UNF sekarang muncul di MetaMask wallet Anda!

---

## 📱 **Metode 3: MetaMask Mobile**

### **iOS/Android:**

1. **Buka app MetaMask**
2. **Tap menu "Assets"**
3. **Tap tombol "+" (Add Token)**
4. **Pilih "Custom Token"**
5. **Toggle network** ke Ethereum/Sepolia
6. **Paste contract address:**
   ```
   0x1234567890abcdef...
   ```
7. **Token details auto-fill**
8. **Tap "Add Tokens"**
9. **Selesai!**

---

## 🔍 **Verifikasi Token**

Setelah menambahkan, cek di MetaMask:

```
✅ Token Name: Unifast Token
✅ Symbol: UNF
✅ Decimals: 18
✅ Network: Ethereum/Sepolia
✅ Balance: [Amount] UNF
```

---

## ⚠️ **Troubleshooting**

### **Issue 1: Token Tidak Muncul**

**Penyebab:**
- Contract address salah
- Network tidak sesuai

**Solusi:**
1. Cek contract address di Etherscan
2. Pastikan network MetaMask sesuai
3. Remove dan add ulang token

### **Issue 2: "Token Not Found"**

**Penyebab:**
- Contract belum deployed
- Address bukan ERC20 token

**Solusi:**
1. Deploy contract dulu
2. Verify contract di Etherscan
3. Test dengan transfer kecil dulu

### **Issue 3: Balance 0**

**Penyebab:**
- Belum punya token UNF
- Token belum di-mint/ditransfer

**Solusi:**
1. Mint token (jika punya MINTER_ROLE)
2. Transfer dari address lain
3. Check balance di Etherscan

---

## 📊 **Token Details**

Setelah deployment, ini detail token UNF:

| Property | Value |
|----------|-------|
| **Token Name** | Unifast Token |
| **Symbol** | UNF |
| **Decimals** | 18 |
| **Token Standard** | ERC-20 |
| **Initial Supply** | 1,000,000 UNF |
| **Max Supply** | 10,000,000 UNF |
| **Network** | Ethereum Mainnet / Sepolia |

---

## 🔗 **Contract Addresses (Setelah Deploy)**

### **Sepolia Testnet:**
```
Token Address: [Akan diupdate setelah deploy]
```

### **Ethereum Mainnet:**
```
Token Address: [Akan diupdate setelah deploy]
```

---

## 🎯 **Quick Add Button (Untuk Website)**

Saya sudah buatkan fungsi di website untuk add token otomatis:

```javascript
async function addTokenToMetaMask() {
    try {
        const tokenAddress = "0x..."; // Contract address
        const tokenSymbol = "UNF";
        const tokenDecimals = 18;
        
        await window.ethereum.request({
            method: 'wallet_watchAsset',
            params: {
                type: 'ERC20',
                options: {
                    address: tokenAddress,
                    symbol: tokenSymbol,
                    decimals: tokenDecimals,
                },
            },
        });
        
        console.log('Token added successfully!');
    } catch (error) {
        console.error('Failed to add token:', error);
    }
}
```

---

## 📝 **Step-by-Step Setelah Deployment**

### **1. Deploy Contract:**
```bash
npx hardhat run scripts/deploy-production.js --network sepolia
```

**Output:**
```
✅ UnifastToken deployed: 0xABC123...
```

### **2. Copy Contract Address:**
```
0xABC123... (copy ini)
```

### **3. Update Website:**
Edit `website/js/web3.js`:
```javascript
const CONTRACT_ADDRESSES = {
    sepolia: {
        token: "0xABC123...",  // Paste address disini
        staking: "0xDEF456..."
    }
};
```

### **4. Add Token di MetaMask:**
- Buka website
- Connect wallet
- Klik "Add UNF Token"
- Confirm di MetaMask

### **5. Verify:**
- Cek MetaMask
- UNF token harus muncul
- Balance akan tampil

---

## 🎨 **Add Token Button di Website**

Saya sudah tambahkan fungsi ini di website. Setelah deploy:

1. **Connect wallet** di website
2. **Klik "Add UNF Token"** button
3. **MetaMask popup** akan muncul
4. **Klik "Add Token"**
5. **Klik "Confirm"**
6. **Done!** Token muncul di wallet

---

## 🔐 **Security Notes**

⚠️ **PENTING:**

- ✅ Selalu verify contract address di Etherscan
- ✅ Jangan add token dari address yang tidak dikenal
- ✅ Check token details sebelum confirm
- ✅ Test dengan amount kecil dulu

---

## 📞 **Support**

Jika masih ada masalah:

1. **Check TROUBLESHOOTING.md**
2. **Buka test-metamask.html** untuk debug
3. **Check console** (F12) untuk error messages

---

## ✅ **Checklist**

- [ ] MetaMask terinstall
- [ ] Contract deployed
- [ ] Contract address copied
- [ ] Network sesuai (Mainnet/Sepolia)
- [ ] Add token via website atau manual
- [ ] Token muncul di MetaMask
- [ ] Balance terlihat

---

**Last Updated:** February 19, 2026  
**Version:** 1.0.0

---

**🎉 Token UNF siap digunakan di MetaMask!**
