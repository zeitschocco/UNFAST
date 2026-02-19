/**
 * Unifast Blockchain V2 - Dashboard JavaScript
 * Enhanced dashboard with tier system, lock periods, and analytics
 */

// State
let dashboardState = {
    connected: false,
    address: null,
    balance: '0',
    staked: '0',
    rewards: '0',
    tier: 0,
    lockEnd: 0,
    autoCompound: false,
    totalEarned: '0',
    transactions: []
};

// Chart instance
let rewardsChart = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', async () => {
    console.log('🚀 Unifast V2 Dashboard initializing...');
    
    // Initialize Web3
    await UnifastV2.initWeb3();
    
    // Setup event listeners
    setupDashboardEventListeners();
    
    // Check if already connected
    if (window.ethereum.selectedAddress) {
        await connectWallet();
    }
    
    console.log('✅ Dashboard initialized');
});

/**
 * Setup dashboard-specific event listeners
 */
function setupDashboardEventListeners() {
    // Connect wallet
    const connectBtn = document.getElementById('connectWallet');
    if (connectBtn) {
        connectBtn.addEventListener('click', connectWallet);
    }
    
    // Navigation
    document.querySelectorAll('.nav-item-v2').forEach(item => {
        item.addEventListener('click', function(e) {
            // Remove active class from all
            document.querySelectorAll('.nav-item-v2').forEach(i => i.classList.remove('active'));
            // Add to current
            this.classList.add('active');
        });
    });
    
    // Stake form
    const stakeAmount = document.getElementById('stakeAmount');
    if (stakeAmount) {
        stakeAmount.addEventListener('input', updateStakeCalculations);
    }
    
    // Lock period selection
    document.querySelectorAll('input[name="lockPeriod"]').forEach(radio => {
        radio.addEventListener('change', updateStakeCalculations);
    });
    
    // Auto-compound toggle
    const autoCompoundToggle = document.getElementById('autoCompoundToggle');
    if (autoCompoundToggle) {
        autoCompoundToggle.addEventListener('change', handleAutoCompoundToggle);
    }
    
    // Max button
    const btnMax = document.getElementById('btnMax');
    if (btnMax) {
        btnMax.addEventListener('click', () => {
            if (stakeAmount && dashboardState.balance) {
                stakeAmount.value = dashboardState.balance;
                updateStakeCalculations();
            }
        });
    }
    
    // Stake button
    const stakeBtn = document.getElementById('stakeBtn');
    if (stakeBtn) {
        stakeBtn.addEventListener('click', handleStake);
    }
    
    // Claim button
    const claimBtn = document.getElementById('claimBtn');
    if (claimBtn) {
        claimBtn.addEventListener('click', handleClaim);
    }
    
    // Chart filters
    document.querySelectorAll('.filter-btn-v2').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn-v2').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            updateChart(this.dataset.period);
        });
    });
    
    // History filters
    document.querySelectorAll('[data-filter]').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('[data-filter]').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterHistory(this.dataset.filter);
        });
    });
    
    // Disconnect button
    const disconnectBtn = document.getElementById('disconnectBtn');
    if (disconnectBtn) {
        disconnectBtn.addEventListener('click', disconnectWallet);
    }
    
    // Switch network button
    const switchNetworkBtn = document.getElementById('switchNetworkBtn');
    if (switchNetworkBtn) {
        switchNetworkBtn.addEventListener('click', handleSwitchNetwork);
    }
}

/**
 * Connect wallet handler
 */
async function connectWallet() {
    try {
        showLoading('Connecting wallet...');
        
        const result = await UnifastV2.connectWallet();
        
        if (result.success) {
            dashboardState.connected = true;
            dashboardState.address = result.address;
            
            showToast('✅ Wallet connected!', 'success');
            updateUIForConnected();
            
            // Load user data
            await loadDashboardData();
            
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
 * Load all dashboard data
 */
async function loadDashboardData() {
    try {
        // Get balance
        dashboardState.balance = await UnifastV2.getTokenBalance();
        
        // Get stake info
        const stakeInfo = await UnifastV2.getStakeInfo();
        if (stakeInfo) {
            dashboardState.staked = stakeInfo.amount;
            dashboardState.rewards = stakeInfo.accumulatedReward;
            dashboardState.tier = stakeInfo.tier;
            dashboardState.lockEnd = stakeInfo.lockEndTime;
            dashboardState.autoCompound = stakeInfo.autoCompound;
            dashboardState.totalEarned = stakeInfo.totalRewardsEarned;
        }
        
        // Get pending rewards
        const pending = await UnifastV2.getPendingRewards();
        
        // Update all UI components
        updateDashboardUI();
        
        // Initialize chart
        initChart();
        
    } catch (error) {
        console.error('Load data error:', error);
    }
}

/**
 * Update UI for connected state
 */
function updateUIForConnected() {
    const connectBtn = document.getElementById('connectWallet');
    if (connectBtn) {
        const shortAddress = `${dashboardState.address.substring(0, 6)}...${dashboardState.address.substring(38)}`;
        connectBtn.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${shortAddress}</span>
        `;
    }
}

/**
 * Update all dashboard UI components
 */
function updateDashboardUI() {
    // Wallet info
    const walletAddress = document.getElementById('walletAddress');
    if (walletAddress && dashboardState.connected) {
        const shortAddress = `${dashboardState.address.substring(0, 6)}...${dashboardState.address.substring(38)}`;
        walletAddress.innerHTML = `
            <i class="fas fa-wallet"></i>
            <span>${shortAddress}</span>
        `;
    }
    
    // Balance
    const walletBalance = document.getElementById('walletBalance');
    if (walletBalance) {
        walletBalance.textContent = `${parseFloat(dashboardState.balance).toFixed(2)} UNF`;
    }
    
    // Available balance
    const availableBalance = document.getElementById('availableBalance');
    if (availableBalance) {
        availableBalance.textContent = parseFloat(dashboardState.balance).toFixed(2);
    }
    
    // Stats
    updateStats();
    
    // Tier display
    updateTierDisplay();
    
    // Lock status
    updateLockStatus();
    
    // Auto-compound status
    const autoCompoundStatus = document.getElementById('autoCompoundStatus');
    if (autoCompoundStatus) {
        autoCompoundStatus.textContent = dashboardState.autoCompound ? 'Enabled' : 'Disabled';
    }
    
    const autoCompoundToggle = document.getElementById('autoCompoundToggle');
    if (autoCompoundToggle) {
        autoCompoundToggle.checked = dashboardState.autoCompound;
    }
    
    // Sidebar tier
    const sidebarTier = document.getElementById('sidebarTier');
    if (sidebarTier) {
        const tierName = UnifastV2.getTierName(dashboardState.tier);
        const tierData = Object.values(UnifastV2.TIERS).find(t => t.id === dashboardState.tier);
        sidebarTier.innerHTML = `<i class="fas fa-crown"></i> ${tierName}`;
        if (tierData) {
            sidebarTier.style.background = tierData.color;
        }
    }
}

/**
 * Update stats cards
 */
function updateStats() {
    // Total staked
    const totalStaked = document.getElementById('totalStaked');
    if (totalStaked) {
        totalStaked.textContent = parseFloat(dashboardState.staked).toFixed(2);
    }
    
    // Pending rewards
    const pendingRewards = document.getElementById('pendingRewards');
    if (pendingRewards) {
        pendingRewards.textContent = parseFloat(dashboardState.rewards).toFixed(2);
    }
    
    // Total earned
    const totalEarned = document.getElementById('totalEarned');
    if (totalEarned) {
        totalEarned.textContent = parseFloat(dashboardState.totalEarned).toFixed(2);
    }
    
    // Effective APY
    updateEffectiveAPYDisplay();
}

/**
 * Update tier display
 */
function updateTierDisplay() {
    const tierData = Object.values(UnifastV2.TIERS).find(t => t.id === dashboardState.tier);
    const tierName = tierData ? tierData.name : 'Bronze';
    
    // User tier display
    const userTier = document.getElementById('userTier');
    if (userTier) {
        userTier.textContent = tierName;
    }
    
    // Tier progress
    updateTierProgress();
    
    // Tier bonus value
    const tierBonusValue = document.getElementById('tierBonusValue');
    if (tierBonusValue) {
        tierBonusValue.textContent = `+${tierData ? tierData.bonus : 0}%`;
    }
    
    // Tier effective APY
    const tierEffectiveApy = document.getElementById('tierEffectiveApy');
    if (tierEffectiveApy) {
        const baseAPY = 2;
        const bonus = tierData ? tierData.bonus : 0;
        const effective = baseAPY * (1 + bonus / 100);
        tierEffectiveApy.textContent = `${effective.toFixed(1)}%`;
    }
}

/**
 * Update tier progress bar
 */
function updateTierProgress() {
    const currentAmount = parseFloat(dashboardState.staked);
    const tiers = Object.values(UnifastV2.TIERS);
    const currentTier = tiers.find(t => t.id === dashboardState.tier);
    const nextTier = tiers[dashboardState.tier + 1];
    
    if (!nextTier) {
        // Max tier
        const fill = document.getElementById('tierProgressFill');
        const text = document.getElementById('tierProgressText');
        const bonus = document.getElementById('tierBonusInfo');
        
        if (fill) fill.style.width = '100%';
        if (text) text.textContent = 'Maximum tier reached!';
        if (bonus) bonus.textContent = '🎉 Diamond tier';
        return;
    }
    
    const progress = Math.min(100, (currentAmount / nextTier.minStake) * 100);
    const remaining = nextTier.minStake - currentAmount;
    
    const fill = document.getElementById('tierProgressFill');
    const text = document.getElementById('tierProgressText');
    const bonus = document.getElementById('tierBonusInfo');
    
    if (fill) fill.style.width = `${progress.toFixed(1)}%`;
    if (text) text.textContent = `${currentAmount.toLocaleString()} / ${nextTier.minStake.toLocaleString()} UNF to ${nextTier.name}`;
    if (bonus) bonus.textContent = `Next: +${nextTier.bonus}% bonus`;
    
    // Update benefits
    const currentTierBenefit = document.getElementById('currentTierBenefit');
    const nextTierBenefit = document.getElementById('nextTierBenefit');
    
    if (currentTierBenefit) currentTierBenefit.textContent = currentTier.name;
    if (nextTierBenefit) nextTierBenefit.textContent = nextTier.name;
}

/**
 * Update lock status
 */
function updateLockStatus() {
    const lockStatus = document.getElementById('lockStatus');
    const lockEnds = document.getElementById('lockEnds');
    const stakeDuration = document.getElementById('stakeDuration');
    
    if (dashboardState.lockEnd > 0) {
        const now = Math.floor(Date.now() / 1000);
        const remaining = dashboardState.lockEnd - now;
        
        if (lockStatus) {
            lockStatus.textContent = remaining > 0 ? 'Locked' : 'Unlocked';
        }
        
        if (lockEnds) {
            if (remaining > 0) {
                const days = Math.ceil(remaining / 86400);
                lockEnds.textContent = `${days} days remaining`;
            } else {
                lockEnds.textContent = 'Now';
            }
        }
        
        if (stakeDuration) {
            const stakedSince = Date.now() / 1000 - (dashboardState.lockEnd - remaining);
            const days = Math.floor((now - stakedSince) / 86400);
            stakeDuration.textContent = `${days} days`;
        }
    } else {
        if (lockStatus) lockStatus.textContent = 'Unlocked';
        if (lockEnds) lockEnds.textContent = '-';
        if (stakeDuration) stakeDuration.textContent = '0 days';
    }
}

/**
 * Update effective APY display
 */
function updateEffectiveAPYDisplay() {
    const tierData = Object.values(UnifastV2.TIERS).find(t => t.id === dashboardState.tier);
    const baseAPY = 2;
    const tierBonus = tierData ? tierData.bonus : 0;
    const effective = baseAPY * (1 + tierBonus / 100);
    
    const effectiveApy = document.getElementById('effectiveApy');
    const apyBreakdown = document.getElementById('apyBreakdown');
    
    if (effectiveApy) {
        effectiveApy.textContent = effective.toFixed(2);
    }
    
    if (apyBreakdown) {
        apyBreakdown.textContent = `Base: ${baseAPY}%${tierBonus > 0 ? ` + Tier: ${tierBonus}%` : ''}`;
    }
}

/**
 * Update stake calculations (real-time)
 */
function updateStakeCalculations() {
    const amount = parseFloat(document.getElementById('stakeAmount')?.value || '0');
    const lockDays = parseInt(document.querySelector('input[name="lockPeriod"]:checked')?.value || '0');
    
    if (amount <= 0) {
        return;
    }
    
    // Calculate tier
    const tier = UnifastV2.calculateTier(amount);
    
    // Calculate effective APY
    const effectiveAPY = UnifastV2.calculateEffectiveAPY(2, tier, lockDays);
    
    // Calculate estimated monthly reward
    const monthlyReward = (amount * effectiveAPY / 100) / 12;
    
    // Update displays
    const estimatedReward = document.getElementById('estimatedReward');
    if (estimatedReward) {
        estimatedReward.textContent = `${monthlyReward.toFixed(2)} UNF/month`;
    }
    
    const effectiveApyDisplay = document.getElementById('effectiveApyDisplay');
    if (effectiveApyDisplay) {
        effectiveApyDisplay.textContent = `${effectiveAPY.toFixed(1)}%`;
    }
    
    const stakeApyDisplay = document.getElementById('stakeApyDisplay');
    if (stakeApyDisplay) {
        stakeApyDisplay.textContent = `${effectiveAPY.toFixed(1)}% APY`;
    }
    
    // Update APY breakdown
    updateApyBreakdown(tier, lockDays);
}

/**
 * Update APY breakdown display
 */
function updateApyBreakdown(tier, lockDays) {
    const tierBonusDisplay = document.getElementById('tierBonusDisplay');
    const lockBonusDisplay = document.getElementById('lockBonusDisplay');
    const effectiveApyDisplay = document.getElementById('effectiveApyDisplay');
    
    const baseAPY = 2;
    const tierBonus = tier.bonus;
    const lockBonus = UnifastV2.LOCK_PERIODS.find(l => l.days === lockDays)?.bonus || 0;
    const effective = baseAPY * (1 + tierBonus / 100 + lockBonus / 100);
    
    if (tierBonusDisplay) tierBonusDisplay.textContent = `+${tierBonus}%`;
    if (lockBonusDisplay) lockBonusDisplay.textContent = `+${lockBonus}%`;
    if (effectiveApyDisplay) effectiveApyDisplay.textContent = `${effective.toFixed(1)}%`;
}

/**
 * Initialize rewards chart
 */
function initChart() {
    const ctx = document.getElementById('rewardsChart');
    if (!ctx) return;
    
    const canvas = ctx.getContext('2d');
    
    // Destroy existing chart
    if (rewardsChart) {
        rewardsChart.destroy();
    }
    
    // Show placeholder if no data
    if (parseFloat(dashboardState.staked) === 0) {
        document.getElementById('chartPlaceholder').style.display = 'flex';
        return;
    }
    
    document.getElementById('chartPlaceholder').style.display = 'none';
    
    // Generate sample data (in production, fetch from contract events)
    const labels = [];
    const data = [];
    const now = new Date();
    
    for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
        
        // Sample data - replace with actual contract data
        const baseReward = parseFloat(dashboardState.staked) * 0.02 / 365;
        data.push((baseReward * (7 - i)).toFixed(4));
    }
    
    rewardsChart = new Chart(canvas, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Rewards (UNF)',
                data: data,
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointHoverRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.parsed.y.toFixed(4)} UNF`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        callback: function(value) {
                            return value.toFixed(4);
                        }
                    }
                }
            }
        }
    });
}

/**
 * Update chart with different period
 */
function updateChart(period) {
    // In production, fetch actual data from contract events
    console.log('Update chart period:', period);
    initChart();
}

/**
 * Filter transaction history
 */
function filterHistory(filter) {
    console.log('Filter history:', filter);
    // In production, filter actual transaction data
}

/**
 * Handle stake action
 */
async function handleStake() {
    try {
        const amount = parseFloat(document.getElementById('stakeAmount')?.value || '0');
        
        if (amount <= 0) {
            showToast('⚠️ Please enter a valid amount', 'warning');
            return;
        }
        
        if (amount > parseFloat(dashboardState.balance)) {
            showToast('⚠️ Insufficient balance', 'warning');
            return;
        }
        
        showLoading('Approving tokens...');
        
        // Check allowance
        const allowance = await UnifastV2.checkAllowance();
        
        if (parseFloat(allowance) < amount) {
            const approveResult = await UnifastV2.approveStaking(amount);
            if (!approveResult.success) {
                throw new Error('Approval failed: ' + approveResult.error);
            }
            showToast('✅ Tokens approved!', 'success');
        }
        
        showLoading('Staking tokens...');
        
        // Get lock period
        const lockDays = parseInt(document.querySelector('input[name="lockPeriod"]:checked')?.value || '0');
        
        // Stake
        let result;
        if (lockDays > 0) {
            result = await UnifastV2.stakeWithLock(amount, lockDays);
        } else {
            result = await UnifastV2.stakeTokens(amount);
        }
        
        if (result.success) {
            showToast('✅ Staking successful!', 'success');
            await loadDashboardData();
            
            // Clear input
            const stakeAmount = document.getElementById('stakeAmount');
            if (stakeAmount) stakeAmount.value = '';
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
        if (parseFloat(dashboardState.rewards) <= 0) {
            showToast('⚠️ No rewards to claim', 'warning');
            return;
        }
        
        showLoading('Claiming rewards...');
        
        const result = await UnifastV2.claimRewards();
        
        if (result.success) {
            showToast('✅ Rewards claimed successfully!', 'success');
            await loadDashboardData();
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
 * Handle auto-compound toggle
 */
async function handleAutoCompoundToggle(e) {
    try {
        const enabled = e.target.checked;
        
        showLoading('Updating auto-compound...');
        
        const result = await UnifastV2.toggleAutoCompound(enabled);
        
        if (result.success) {
            dashboardState.autoCompound = enabled;
            showToast(`✅ Auto-compound ${enabled ? 'enabled' : 'disabled'}!`, 'success');
            
            // Update UI
            const autoCompoundStatus = document.getElementById('autoCompoundStatus');
            if (autoCompoundStatus) {
                autoCompoundStatus.textContent = enabled ? 'Enabled' : 'Disabled';
            }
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
 * Handle switch network
 */
async function handleSwitchNetwork() {
    try {
        const result = await UnifastV2.switchToNetwork('sepolia');
        
        if (result.success) {
            showToast('✅ Network switched!', 'success');
            setTimeout(() => location.reload(), 2000);
        } else {
            throw new Error(result.error);
        }
    } catch (error) {
        console.error('Switch network error:', error);
        showToast('❌ ' + error.message, 'error');
    }
}

/**
 * Disconnect wallet
 */
function disconnectWallet() {
    if (confirm('Are you sure you want to disconnect?')) {
        dashboardState.connected = false;
        dashboardState.address = null;
        location.reload();
    }
}

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
    const toast = document.getElementById('walletToast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (!toast || !toastMessage) return;
    
    toastMessage.textContent = message;
    toast.className = `toast-v2 show toast-${type}`;
    
    setTimeout(() => {
        toast.className = 'toast-v2';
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
        overlay.className = 'loading-overlay-v2';
        overlay.innerHTML = `
            <div class="spinner-v2"></div>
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
            await loadDashboardData();
        }
    }, 10000);
}

/**
 * Copy to clipboard
 */
function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        const text = element.textContent;
        navigator.clipboard.writeText(text).then(() => {
            showToast('📋 Copied to clipboard!', 'success');
        });
    }
}

// Export for global access
window.UnifastDashboard = {
    connectWallet,
    loadDashboardData,
    handleStake,
    handleClaim,
    handleAutoCompoundToggle,
    showToast,
    showLoading,
    hideLoading,
    copyToClipboard
};
