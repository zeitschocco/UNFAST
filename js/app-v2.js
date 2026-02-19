/**
 * Unifast Blockchain V2 - Main Application
 * Features: Tier System, Lock Periods, Auto-Compound
 */

// State
let appState = {
    connected: false,
    address: null,
    balance: '0',
    staked: '0',
    rewards: '0',
    tier: 0,
    lockEnd: 0,
    autoCompound: false
};

// DOM Elements
const elements = {};

// Initialize app
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 Unifast V2 App initializing...');
    
    // Cache DOM elements
    cacheElements();
    
    // Initialize Web3
    await UnifastV2.initWeb3();
    
    // Setup event listeners
    setupEventListeners();
    
    // Check if already connected
    if (window.ethereum.selectedAddress) {
        await connectWallet();
    }
    
    console.log('✅ App initialized');
});

/**
 * Cache DOM elements for performance
 */
function cacheElements() {
    elements.connectBtn = document.getElementById('connectWallet');
    elements.stakeAmount = document.getElementById('stakeAmount');
    elements.stakeBtn = document.getElementById('stakeBtn');
    elements.claimBtn = document.getElementById('claimBtn');
    elements.unstakeBtn = document.getElementById('unstakeBtn');
    elements.userBalance = document.getElementById('userBalance');
    elements.stakedAmount = document.getElementById('stakedAmount');
    elements.pendingRewards = document.getElementById('pendingRewards');
    elements.accumulatedRewards = document.getElementById('accumulatedRewards');
    elements.stakeDuration = document.getElementById('stakeDuration');
    elements.walletToast = document.getElementById('walletToast');
    elements.toastMessage = document.getElementById('toastMessage');
    
    // V2 Elements
    elements.lockPeriodSelect = document.getElementById('lockPeriodSelect');
    elements.autoCompoundToggle = document.getElementById('autoCompoundToggle');
    elements.tierDisplay = document.getElementById('tierDisplay');
    elements.effectiveApy = document.getElementById('effectiveApy');
}

/**
 * Setup event listeners
 */
function setupEventListeners() {
    // Connect wallet
    if (elements.connectBtn) {
        elements.connectBtn.addEventListener('click', connectWallet);
    }
    
    // Stake button
    if (elements.stakeBtn) {
        elements.stakeBtn.addEventListener('click', handleStake);
    }
    
    // Claim button
    if (elements.claimBtn) {
        elements.claimBtn.addEventListener('click', handleClaim);
    }
    
    // Unstake button
    if (elements.unstakeBtn) {
        elements.unstakeBtn.addEventListener('click', handleUnstake);
    }
    
    // Max button
    const maxBtn = document.querySelector('.btn-max');
    if (maxBtn) {
        maxBtn.addEventListener('click', () => {
            if (elements.stakeAmount && appState.balance) {
                elements.stakeAmount.value = appState.balance;
                updateEstimatedReward();
            }
        });
    }
    
    // Stake amount input
    if (elements.stakeAmount) {
        elements.stakeAmount.addEventListener('input', updateEstimatedReward);
    }
    
    // Lock period select
    if (elements.lockPeriodSelect) {
        elements.lockPeriodSelect.addEventListener('change', updateEffectiveAPY);
    }
    
    // Auto-compound toggle
    if (elements.autoCompoundToggle) {
        elements.autoCompoundToggle.addEventListener('change', handleAutoCompoundToggle);
    }
    
    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

/**
 * Connect wallet handler
 */
async function connectWallet() {
    try {
        showLoading();
        
        const result = await UnifastV2.connectWallet();
        
        if (result.success) {
            appState.connected = true;
            appState.address = result.address;
            
            showToast('✅ Wallet connected!', 'success');
            updateUIForConnected();
            
            // Load user data
            await loadUserData();
            
            // Start auto-refresh
            startAutoRefresh();
        } else {
            showToast('❌ ' + result.error, 'error');
        }
    } catch (error) {
        console.error('Connect error:', error);
        showToast('❌ Failed to connect wallet', 'error');
    } finally {
        hideLoading();
    }
}

/**
 * Load user data
 */
async function loadUserData() {
    try {
        // Get balance
        appState.balance = await UnifastV2.getTokenBalance();
        
        // Get stake info
        const stakeInfo = await UnifastV2.getStakeInfo();
        if (stakeInfo) {
            appState.staked = stakeInfo.amount;
            appState.rewards = stakeInfo.accumulatedReward;
            appState.tier = stakeInfo.tier;
            appState.lockEnd = stakeInfo.lockEndTime;
            appState.autoCompound = stakeInfo.autoCompound;
        }
        
        // Get pending rewards
        const pending = await UnifastV2.getPendingRewards();
        
        // Update UI
        updateUserInterface();
        
    } catch (error) {
        console.error('Load data error:', error);
    }
}

/**
 * Update UI for connected state
 */
function updateUIForConnected() {
    if (elements.connectBtn) {
        const shortAddress = `${appState.address.substring(0, 6)}...${appState.address.substring(38)}`;
        elements.connectBtn.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${shortAddress}</span>
        `;
    }
}

/**
 * Update user interface with data
 */
function updateUserInterface() {
    // Balance
    if (elements.userBalance) {
        elements.userBalance.textContent = parseFloat(appState.balance).toFixed(2);
    }
    
    // Staked amount
    if (elements.stakedAmount) {
        elements.stakedAmount.textContent = `${parseFloat(appState.staked).toFixed(2)} UNF`;
    }
    
    // Pending rewards
    if (elements.pendingRewards) {
        elements.pendingRewards.textContent = `${parseFloat(appState.rewards).toFixed(2)} UNF`;
    }
    
    // Accumulated rewards
    if (elements.accumulatedRewards) {
        elements.accumulatedRewards.textContent = `${parseFloat(appState.rewards).toFixed(2)} UNF`;
    }
    
    // Stake duration
    if (elements.stakeDuration && appState.lockEnd > 0) {
        const now = Math.floor(Date.now() / 1000);
        const remaining = appState.lockEnd - now;
        if (remaining > 0) {
            const days = Math.ceil(remaining / 86400);
            elements.stakeDuration.textContent = `${days} days locked`;
        } else {
            elements.stakeDuration.textContent = 'Unlocked';
        }
    }
    
    // Tier display
    if (elements.tierDisplay) {
        const tier = UnifastV2.getTierName(appState.tier);
        const tierData = Object.values(UnifastV2.TIERS).find(t => t.id === appState.tier);
        elements.tierDisplay.innerHTML = `
            <span class="tier-badge" style="background: ${tierData?.color || '#666'}">
                <i class="fas fa-crown"></i> ${tier}
            </span>
        `;
    }
    
    // Effective APY
    if (elements.effectiveApy) {
        const baseAPY = 2;
        const tierData = Object.values(UnifastV2.TIERS).find(t => t.id === appState.tier);
        const tierBonus = tierData ? tierData.bonus : 0;
        const effective = baseAPY * (1 + tierBonus / 100);
        elements.effectiveApy.textContent = `${effective.toFixed(1)}% APY`;
    }
    
    // Auto-compound toggle
    if (elements.autoCompoundToggle) {
        elements.autoCompoundToggle.checked = appState.autoCompound;
    }
}

/**
 * Handle stake action
 */
async function handleStake() {
    try {
        const amount = parseFloat(elements.stakeAmount?.value || '0');
        
        if (amount <= 0) {
            showToast('⚠️ Please enter a valid amount', 'warning');
            return;
        }
        
        if (amount > parseFloat(appState.balance)) {
            showToast('⚠️ Insufficient balance', 'warning');
            return;
        }
        
        showLoading('Approving tokens...');
        
        // Check allowance
        const allowance = await UnifastV2.checkAllowance();
        
        if (parseFloat(allowance) < amount) {
            // Need to approve
            const approveResult = await UnifastV2.approveStaking(amount);
            if (!approveResult.success) {
                throw new Error('Approval failed: ' + approveResult.error);
            }
            showToast('✅ Tokens approved!', 'success');
        }
        
        showLoading('Staking tokens...');
        
        // Get lock period if selected
        const lockDays = elements.lockPeriodSelect ? parseInt(elements.lockPeriodSelect.value) : 0;
        
        // Stake
        let result;
        if (lockDays > 0) {
            result = await UnifastV2.stakeWithLock(amount, lockDays);
        } else {
            result = await UnifastV2.stakeTokens(amount);
        }
        
        if (result.success) {
            showToast('✅ Staking successful!', 'success');
            
            // Refresh data
            await loadUserData();
            
            // Clear input
            if (elements.stakeAmount) {
                elements.stakeAmount.value = '';
            }
        } else {
            throw new Error(result.error);
        }
        
    } catch (error) {
        console.error('Stake error:', error);
        showToast('❌ ' + error.message, 'error');
    } finally {
        hideLoading();
    }
}

/**
 * Handle claim action
 */
async function handleClaim() {
    try {
        if (parseFloat(appState.rewards) <= 0) {
            showToast('⚠️ No rewards to claim', 'warning');
            return;
        }
        
        showLoading('Claiming rewards...');
        
        const result = await UnifastV2.claimRewards();
        
        if (result.success) {
            showToast('✅ Rewards claimed successfully!', 'success');
            
            // Refresh data
            await loadUserData();
        } else {
            throw new Error(result.error);
        }
        
    } catch (error) {
        console.error('Claim error:', error);
        showToast('❌ ' + error.message, 'error');
    } finally {
        hideLoading();
    }
}

/**
 * Handle unstake action
 */
async function handleUnstake() {
    try {
        const amount = parseFloat(appState.staked);
        
        if (amount <= 0) {
            showToast('⚠️ No staked tokens', 'warning');
            return;
        }
        
        // Confirm
        if (!confirm(`Are you sure you want to unstake ${amount.toFixed(2)} UNF?`)) {
            return;
        }
        
        showLoading('Unstaking tokens...');
        
        const result = await UnifastV2.unstakeTokens(amount);
        
        if (result.success) {
            showToast('✅ Unstaking successful!', 'success');
            
            // Refresh data
            await loadUserData();
        } else {
            throw new Error(result.error);
        }
        
    } catch (error) {
        console.error('Unstake error:', error);
        showToast('❌ ' + error.message, 'error');
    } finally {
        hideLoading();
    }
}

/**
 * Handle auto-compound toggle
 */
async function handleAutoCompoundToggle(e) {
    try {
        const enabled = e.target.checked;
        
        showLoading('Updating auto-compound...');
        
        const result = await UnifastV2.toggleAutoCompound(enabled);
        
        if (result.success) {
            appState.autoCompound = enabled;
            showToast(`✅ Auto-compound ${enabled ? 'enabled' : 'disabled'}!`, 'success');
        } else {
            throw new Error(result.error);
        }
        
    } catch (error) {
        console.error('Auto-compound error:', error);
        showToast('❌ ' + error.message, 'error');
        // Revert toggle
        e.target.checked = !enabled;
    } finally {
        hideLoading();
    }
}

/**
 * Update estimated reward display
 */
function updateEstimatedReward() {
    const amount = parseFloat(elements.stakeAmount?.value || '0');
    const lockDays = elements.lockPeriodSelect ? parseInt(elements.lockPeriodSelect.value) : 0;
    
    if (amount > 0) {
        const tier = UnifastV2.calculateTier(amount);
        const effectiveAPY = UnifastV2.calculateEffectiveAPY(2, tier, lockDays);
        const monthlyReward = (amount * effectiveAPY / 100) / 12;
        
        const estimatedEl = document.getElementById('estimatedReward');
        if (estimatedEl) {
            estimatedEl.textContent = `${monthlyReward.toFixed(2)} UNF/month`;
        }
    }
}

/**
 * Update effective APY display
 */
function updateEffectiveAPY() {
    const amount = parseFloat(elements.stakeAmount?.value || '0');
    const lockDays = elements.lockPeriodSelect ? parseInt(elements.lockPeriodSelect.value) : 0;
    
    if (amount > 0) {
        const tier = UnifastV2.calculateTier(amount);
        const effectiveAPY = UnifastV2.calculateEffectiveAPY(2, tier, lockDays);
        
        if (elements.effectiveApy) {
            elements.effectiveApy.textContent = `${effectiveAPY.toFixed(1)}% APY`;
        }
    }
}

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
    if (!elements.walletToast || !elements.toastMessage) return;
    
    elements.toastMessage.textContent = message;
    elements.walletToast.className = `toast show toast-${type}`;
    
    setTimeout(() => {
        elements.walletToast.className = 'toast';
    }, 3000);
}

/**
 * Show loading overlay
 */
function showLoading(message = 'Processing...') {
    let overlay = document.getElementById('loadingOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'loadingOverlay';
        overlay.className = 'loading-overlay';
        overlay.innerHTML = `
            <div class="spinner"></div>
            <p>${message}</p>
        `;
        document.body.appendChild(overlay);
    } else {
        overlay.querySelector('p').textContent = message;
        overlay.style.display = 'flex';
    }
}

/**
 * Hide loading overlay
 */
function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

/**
 * Auto-refresh data
 */
let refreshInterval = null;

function startAutoRefresh() {
    if (refreshInterval) {
        clearInterval(refreshInterval);
    }
    
    // Refresh every 10 seconds
    refreshInterval = setInterval(async () => {
        if (UnifastV2.isConnected) {
            await loadUserData();
        }
    }, 10000);
}

// Export for global access
window.UnifastApp = {
    connectWallet,
    loadUserData,
    handleStake,
    handleClaim,
    handleUnstake,
    handleAutoCompoundToggle,
    showToast,
    showLoading,
    hideLoading
};
