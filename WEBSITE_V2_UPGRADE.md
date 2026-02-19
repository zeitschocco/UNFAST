# 🌐 Unifast Blockchain V2 - Website Upgrade Guide

**Version:** 2.0.0
**Date:** February 20, 2026
**Status:** ✅ READY

---

## 📋 Overview

Website Unifast telah di-upgrade untuk mendukung semua fitur V2:
- ✅ Tier System (Bronze, Silver, Gold, Platinum, Diamond)
- ✅ Lock Periods (30, 90, 180, 365 days)
- ✅ Auto-Compounding
- ✅ Dynamic APY Calculation
- ✅ Enhanced Dashboard
- ✅ Modern, Responsive Design

---

## 📁 New Files Created

### HTML Files
```
website/
├── index-v2.html              ✅ Main landing page V2
├── dashboard-v2.html          ✅ Enhanced dashboard
└── (original files preserved)
```

### CSS Files
```
website/css/
├── style-v2.css               ✅ Main stylesheet V2
└── (original style.css preserved)
```

### JavaScript Files
```
website/js/
├── web3-v2.js                 ✅ Web3 integration V2
├── app-v2.js                  ✅ Main app logic V2
├── calculator-v2.js           ✅ APY calculator
└── (original files preserved)
```

---

## 🎨 Design Improvements

### Visual Enhancements

1. **Modern Gradient Design**
   - Primary gradient: Purple to Blue
   - Gold accents for premium tiers
   - Smooth animations and transitions

2. **Tier Visualization**
   - Color-coded tier cards
   - Interactive tier progress bar
   - Badge system for current tier

3. **Lock Period Selector**
   - Radio button cards
   - Visual bonus indicators
   - Clear lock duration display

4. **Responsive Layout**
   - Mobile-first design
   - Tablet optimization
   - Desktop enhanced view

### Color Scheme

```css
--primary: #6366f1    /* Purple */
--secondary: #0ea5e9  /* Blue */
--bronze: #cd7f32     /* Bronze tier */
--silver: #c0c0c0     /* Silver tier */
--gold: #ffd700       /* Gold tier */
--platinum: #e5e4e2   /* Platinum tier */
--diamond: #b9f2ff    /* Diamond tier */
```

---

## 🔧 Features Implementation

### 1. Tier System Display

**Location:** `index-v2.html` - Tiers Section

```html
<div class="tiers-grid-v2">
    <!-- 5 tier cards: Bronze, Silver, Gold, Platinum, Diamond -->
</div>
```

**Features:**
- Visual tier cards with colors
- Bonus percentage display
- APY calculation per tier
- Popular tier highlighting (Gold)

### 2. Lock Period Selector

**Location:** `index-v2.html` - Staking Section

```html
<div class="lock-options-v2">
    <!-- 5 lock options: 0, 30, 90, 180, 365 days -->
</div>
```

**Features:**
- Radio button selection
- Bonus badge display
- Visual feedback on selection
- Effective APY calculation

### 3. Auto-Compound Toggle

**Location:** `index-v2.html` - Staking Form

```html
<label class="switch-v2">
    <input type="checkbox" id="autoCompoundToggle">
    <span class="slider-v2"></span>
</label>
```

**Features:**
- Toggle switch UI
- Real-time status update
- Transaction integration
- Benefit explanation

### 4. APY Calculator

**Location:** `calculator-v2.js`

```javascript
window.UnifastCalculator = {
    calculateAPY: function(amount, lockDays) {
        // Returns: tier, tierBonus, lockBonus, effectiveAPY
    }
}
```

**Features:**
- Real-time calculation
- Tier detection
- Lock bonus calculation
- Display updates

### 5. Enhanced Dashboard

**Location:** `dashboard-v2.html`

**New Sections:**
- Tier Progress Bar
- Lock Periods Overview
- Rewards Breakdown
- Transaction History (enhanced)
- Settings (contract addresses)

---

## 💻 Web3 Integration

### Contract Addresses Configuration

**File:** `web3-v2.js`

```javascript
const CONTRACT_ADDRESSES = {
    sepolia: {
        token: '0x...',    // Update after deployment
        staking: '0x...'   // Update after deployment
    },
    mainnet: {
        token: '0x...',    // Update after deployment
        staking: '0x...'   // Update after deployment
    },
    localhost: {
        token: '0x...',    // Update after deployment
        staking: '0x...'   // Update after deployment
    }
};
```

**IMPORTANT:** Update these addresses after deploying V2 contracts!

### Available Functions

```javascript
// Connection
await UnifastV2.initWeb3()
await UnifastV2.connectWallet()

// Read
await UnifastV2.getTokenBalance()
await UnifastV2.getStakeInfo()
await UnifastV2.getPendingRewards()
await UnifastV2.checkAllowance()

// Write
await UnifastV2.approveStaking(amount)
await UnifastV2.stakeTokens(amount)
await UnifastV2.stakeWithLock(amount, lockDays)
await UnifastV2.unstakeTokens(amount)
await UnifastV2.claimRewards()
await UnifastV2.toggleAutoCompound(enabled)

// Utilities
UnifastV2.calculateTier(amount)
UnifastV2.calculateEffectiveAPY(baseAPY, tier, lockDays)
UnifastV2.getTierName(tierId)
UnifastV2.getLockPeriodName(days)
```

---

## 🚀 How to Use

### 1. Update Contract Addresses

After deploying V2 contracts, update `web3-v2.js`:

```javascript
// Example for localhost testing
CONTRACT_ADDRESSES = {
    localhost: {
        token: '0x5FbDB2315678afecb367f032d93F642f64180aa3',
        staking: '0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512'
    }
}
```

### 2. Start Local Server

```bash
cd website

# Option 1: Python
python -m http.server 8000

# Option 2: Node.js (http-server)
npx http-server -p 8000

# Option 3: PHP
php -S localhost:8000
```

### 3. Open in Browser

```
http://localhost:8000/index-v2.html
http://localhost:8000/dashboard-v2.html
```

### 4. Connect MetaMask

1. Click "Connect Wallet"
2. Select MetaMask
3. Approve connection
4. Website will load your data

---

## 📊 Dashboard Features

### Overview Section

- **Total Staked:** Current staked amount
- **Pending Rewards:** Unclaimed rewards
- **Total Earned:** Lifetime rewards
- **Effective APY:** Current APY with bonuses
- **Rewards Chart:** Visual accumulation
- **Tier Progress:** Progress to next tier

### Stake Section

- **Amount Input:** With MAX button
- **Lock Selection:** 5 lock period options
- **Auto-Compound Toggle:** Enable/disable
- **APY Breakdown:** Real-time calculation
- **Stake Stats:** Current staking info

### Rewards Section

- **Claimable Amount:** Available to claim
- **Rewards Breakdown:** Base + Tier + Lock bonuses
- **Claim Button:** One-click claiming
- **Information:** How rewards work

### Lock Periods Section

- **Active Locks:** Current lock status
- **Lock Benefits:** Bonus explanation
- **Unlock Timer:** Time remaining

### History Section

- **Transaction List:** All transactions
- **Filter Options:** By type (stake, unstake, claim, lock)
- **Search:** By transaction hash
- **Status:** Pending/Confirmed

### Settings Section

- **Network Info:** Current network
- **Contract Addresses:** Copy to clipboard
- **Preferences:** Auto-refresh, notifications
- **Danger Zone:** Disconnect wallet

---

## 🎯 Key UI Components

### Tier Badge

```html
<span class="tier-badge-v2" style="background: #ffd700">
    <i class="fas fa-crown"></i> Gold
</span>
```

### Lock Option Card

```html
<label class="lock-option-card-v2">
    <input type="radio" name="lockPeriod" value="90">
    <div class="lock-card-content-v2">
        <i class="fas fa-calendar-alt"></i>
        <span>90 Days</span>
        <span class="lock-bonus-badge-v2 bonus-15">+15%</span>
    </div>
</label>
```

### APY Breakdown Display

```html
<div class="apy-breakdown-v2">
    <div class="apy-item-v2">
        <span>Base APY</span>
        <span>2.0%</span>
    </div>
    <div class="apy-item-v2">
        <span>Tier Bonus</span>
        <span>+25%</span>
    </div>
    <div class="apy-item-v2 total">
        <span>Effective APY</span>
        <span>2.5%</span>
    </div>
</div>
```

---

## 📱 Responsive Design

### Breakpoints

```css
/* Mobile */
@media (max-width: 768px) {
    - Single column layout
    - Stacked cards
    - Mobile menu
}

/* Tablet */
@media (max-width: 1024px) {
    - Two column grid
    - Adjusted spacing
    - Touch-friendly buttons
}

/* Desktop */
@media (min-width: 1025px) {
    - Full feature display
    - Hover effects
    - Multi-column layouts
}
```

### Mobile Optimizations

- Hamburger menu (planned)
- Touch-friendly buttons
- Simplified layouts
- Bottom navigation (optional)

---

## 🔧 Customization Guide

### Change Colors

Edit `style-v2.css`:

```css
:root {
    --primary: #YOUR_COLOR;
    --secondary: #YOUR_COLOR;
    /* ... other colors */
}
```

### Add New Tier

1. Update CSS variables:
```css
--newtier: #COLOR_CODE;
```

2. Add tier card in HTML:
```html
<div class="tier-card-v2" style="--tier-color: var(--newtier)">
    <!-- Tier content -->
</div>
```

3. Update JavaScript:
```javascript
const TIERS = {
    // ... existing tiers
    NEW_TIER: { id: 5, name: 'New', minStake: 2000000, bonus: 150 }
}
```

### Add New Lock Period

1. Update `web3-v2.js`:
```javascript
const LOCK_PERIODS = [
    // ... existing periods
    { days: 730, bonus: 100, name: '2 Years' }
]
```

2. Add UI element in HTML:
```html
<label class="lock-option-v2">
    <input type="radio" name="lockPeriod" value="730">
    <!-- Lock option content -->
</label>
```

---

## 🐛 Troubleshooting

### Wallet Not Connecting

**Problem:** MetaMask doesn't respond

**Solution:**
```javascript
// Check if MetaMask is installed
if (typeof window.ethereum === 'undefined') {
    alert('Please install MetaMask!');
}

// Request account access
await window.ethereum.request({ method: 'eth_requestAccounts' });
```

### Contracts Not Found

**Problem:** "Contract not initialized" error

**Solution:**
1. Check contract addresses in `web3-v2.js`
2. Ensure contracts are deployed
3. Verify network matches (localhost, Sepolia, etc.)

### Styling Issues

**Problem:** CSS not loading

**Solution:**
1. Check file paths in HTML
2. Clear browser cache
3. Check for CSS syntax errors

### Calculator Not Working

**Problem:** APY calculator shows wrong values

**Solution:**
1. Check `calculator-v2.js` is loaded
2. Verify input IDs match
3. Check event listeners are attached

---

## 📈 Performance Optimization

### Implemented Optimizations

1. **CSS Variables** - Fast theme changes
2. **Event Delegation** - Fewer event listeners
3. **Debounced Inputs** - Reduced calculations
4. **Lazy Loading** - Charts load on demand
5. **Cached Elements** - DOM caching in app-v2.js

### Recommended Improvements

1. **Image Optimization**
   - Use WebP format
   - Implement lazy loading
   - Compress images

2. **Code Splitting**
   - Split large JS files
   - Load modules on demand

3. **Service Worker**
   - Offline support
   - Faster repeat visits

---

## 🔒 Security Considerations

### Implemented Security

1. **Input Validation** - All amounts validated
2. **Error Handling** - Try-catch blocks
3. **Address Validation** - Check for zero address
4. **Transaction Confirmation** - User confirms all TX
5. **No Private Keys** - Never store keys

### Best Practices

1. **Never expose private keys**
2. **Always use HTTPS in production**
3. **Validate all user inputs**
4. **Implement rate limiting**
5. **Use Content Security Policy (CSP)**

---

## 📊 Analytics Integration

### Recommended Tracking

```javascript
// Track stake transactions
function trackStake(amount, lockDays, tier) {
    // Google Analytics / Mixpanel / etc.
    gtag('event', 'stake', {
        amount: amount,
        lock_days: lockDays,
        tier: tier
    });
}

// Track tier upgrades
function trackTierUpgrade(oldTier, newTier) {
    gtag('event', 'tier_upgrade', {
        old_tier: oldTier,
        new_tier: newTier
    });
}
```

---

## 🎯 Next Steps

### Immediate Tasks

1. ✅ Update contract addresses after deployment
2. ✅ Test all features on localhost
3. ✅ Test on Sepolia testnet
4. ✅ Fix any bugs found

### Short-Term Improvements

1. Add transaction history tracking
2. Implement push notifications
3. Add export functionality (CSV)
4. Create mobile app version

### Long-Term Vision

1. Multi-language support
2. Dark mode toggle
3. Advanced charts (TradingView)
4. Social features (leaderboards)
5. Mobile apps (iOS/Android)

---

## 📞 Support

### Documentation

- [V2 Upgrade Summary](../V2_UPGRADE_SUMMARY.md)
- [Quick Start Guide](../QUICKSTART_V2.md)
- [Competitive Analysis](../COMPETITIVE_ANALYSIS.md)

### Contact

- GitHub Issues: Bug reports
- Email: support@unifast.example

---

## ✅ Deployment Checklist

Before deploying website to production:

- [ ] Update contract addresses in `web3-v2.js`
- [ ] Test on localhost
- [ ] Test on Sepolia testnet
- [ ] Test all features (stake, unstake, claim, lock)
- [ ] Test on multiple browsers (Chrome, Firefox, Safari)
- [ ] Test on mobile devices
- [ ] Check all links work
- [ ] Optimize images
- [ ] Minify CSS/JS
- [ ] Setup HTTPS
- [ ] Configure CDN
- [ ] Setup analytics
- [ ] Test error scenarios
- [ ] Create backup of original files

---

**Status:** ✅ READY FOR USE
**Version:** 2.0.0
**Last Updated:** February 20, 2026

---

© 2026 Unifast Blockchain. All rights reserved.
