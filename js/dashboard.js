/**
 * Unifast Dashboard - Main JavaScript
 */

// State
let isConnected = false;
let userAddress = null;
let stakingData = null;

// Initialize dashboard
document.addEventListener('DOMContentLoaded', async () => {
    initializeNavigation();
    initializeWalletConnection();
    initializeChart();
    loadDashboardData();
    
    // Auto-refresh data every 30 seconds
    setInterval(loadDashboardData, 30000);
});

/**
 * Initialize navigation
 */
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.dashboard-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            const target = item.getAttribute('href');
            
            // Update active nav
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Show target section
            sections.forEach(section => {
                section.style.display = 'none';
                if (section.id === target.substring(1)) {
                    section.style.display = 'block';
                }
            });
        });
    });
}

/**
 * Initialize wallet connection
 */
async function initializeWalletConnection() {
    const connectBtn = document.getElementById('connectWallet');
    
    if (connectBtn) {
        connectBtn.addEventListener('click', async () => {
            if (window.UnifastWeb3) {
                const connected = await window.UnifastWeb3.connectWallet();
                if (connected) {
                    isConnected = true;
                    updateDashboardUI();
                }
            }
        });
    }
}

/**
 * Update dashboard UI after connection
 */
function updateDashboardUI() {
    const welcomeBanner = document.getElementById('welcomeBanner');
    const walletAddress = document.getElementById('walletAddress');
    const walletBalance = document.getElementById('walletBalance');
    
    if (isConnected && userAddress) {
        welcomeBanner.classList.add('connected');
        walletAddress.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${shortenAddress(userAddress)}</span>
        `;
    }
    
    loadDashboardData();
}

/**
 * Load dashboard data
 */
async function loadDashboardData() {
    if (!window.UnifastWeb3 || !isConnected) {
        showConnectPrompt();
        return;
    }
    
    try {
        await window.UnifastWeb3.loadUserData();
        updateStats();
        updateHistory();
    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

/**
 * Show connect prompt
 */
function showConnectPrompt() {
    const chartPlaceholder = document.getElementById('chartPlaceholder');
    if (chartPlaceholder) {
        chartPlaceholder.style.display = 'block';
    }
}

/**
 * Update stats display
 */
function updateStats() {
    // Get values from Web3 module
    const stakedAmount = document.getElementById('stakedAmount')?.value || 0;
    const pendingRewards = document.getElementById('pendingRewards')?.textContent || '0.00';
    
    // Update overview stats
    const totalStakedEl = document.getElementById('totalStaked');
    const pendingRewardsEl = document.getElementById('pendingRewards');
    const totalEarnedEl = document.getElementById('totalEarned');
    
    if (totalStakedEl) {
        totalStakedEl.textContent = stakedAmount;
    }
    
    if (pendingRewardsEl) {
        pendingRewardsEl.textContent = pendingRewards.replace(' UNF', '');
    }
}

/**
 * Update transaction history
 */
function updateHistory() {
    const tbody = document.getElementById('historyTableBody');
    if (!tbody) return;
    
    // Placeholder - will be populated with actual data from blockchain
    tbody.innerHTML = `
        <tr class="empty-state">
            <td colspan="7">
                <i class="fas fa-receipt"></i>
                <p>No transactions yet</p>
                <span>Start staking to see your transaction history</span>
            </td>
        </tr>
    `;
}

/**
 * Initialize chart
 */
function initializeChart() {
    const ctx = document.getElementById('rewardsChart');
    if (!ctx) return;
    
    const chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
            datasets: [{
                label: 'Rewards (UNF)',
                data: [0, 0, 0, 0, 0, 0, 0],
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    grid: {
                        color: '#374151'
                    },
                    ticks: {
                        color: '#9CA3AF'
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#9CA3AF'
                    }
                }
            }
        }
    });
    
    window.rewardsChart = chart;
}

/**
 * Update chart data
 */
function updateChartData(data) {
    if (!window.rewardsChart) return;
    
    window.rewardsChart.data.datasets[0].data = data;
    window.rewardsChart.update();
}

/**
 * Stake tokens handler
 */
async function handleStake() {
    const amountInput = document.getElementById('stakeAmount');
    const amount = parseFloat(amountInput.value);
    
    if (!amount || amount <= 0) {
        showToast('Please enter a valid amount', 'error');
        return;
    }
    
    const stakeBtn = document.getElementById('stakeBtn');
    setLoading(stakeBtn, true);
    
    try {
        const success = await window.UnifastWeb3.stakeTokens(amount);
        if (success) {
            amountInput.value = '';
            await loadDashboardData();
            showToast('Staking successful!', 'success');
        }
    } catch (error) {
        console.error('Staking error:', error);
    } finally {
        setLoading(stakeBtn, false);
    }
}

/**
 * Claim rewards handler
 */
async function handleClaim() {
    const claimBtn = document.getElementById('claimBtn');
    setLoading(claimBtn, true);
    
    try {
        const success = await window.UnifastWeb3.claimRewards();
        if (success) {
            await loadDashboardData();
            showToast('Rewards claimed successfully!', 'success');
        }
    } catch (error) {
        console.error('Claim error:', error);
    } finally {
        setLoading(claimBtn, false);
    }
}

/**
 * Set loading state
 */
function setLoading(button, loading) {
    if (loading) {
        button.disabled = true;
        button.dataset.originalText = button.innerHTML;
        button.innerHTML = '<div class="spinner"></div> Processing...';
    } else {
        button.disabled = false;
        button.innerHTML = button.dataset.originalText || button.innerHTML;
    }
}

/**
 * Show toast notification
 */
function showToast(message, type = 'info') {
    const toast = document.getElementById('walletToast');
    const toastMessage = document.getElementById('toastMessage');
    const icon = toast.querySelector('i');
    
    toastMessage.textContent = message;
    
    switch(type) {
        case 'success':
            icon.className = 'fas fa-check-circle';
            icon.style.color = '#10b981';
            break;
        case 'error':
            icon.className = 'fas fa-exclamation-circle';
            icon.style.color = '#ef4444';
            break;
        default:
            icon.className = 'fas fa-info-circle';
            icon.style.color = '#0ea5e9';
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/**
 * Shorten address
 */
function shortenAddress(address) {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

/**
 * Format number
 */
function formatNumber(num) {
    return parseFloat(num).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Event listeners for stake form
document.addEventListener('DOMContentLoaded', () => {
    const stakeBtn = document.getElementById('stakeBtn');
    const claimBtn = document.getElementById('claimBtn');
    const btnMax = document.getElementById('btnMax');
    const stakeAmount = document.getElementById('stakeAmount');
    
    if (stakeBtn) {
        stakeBtn.addEventListener('click', handleStake);
    }
    
    if (claimBtn) {
        claimBtn.addEventListener('click', handleClaim);
    }
    
    if (btnMax && stakeAmount) {
        btnMax.addEventListener('click', async () => {
            const balance = document.getElementById('availableBalance')?.textContent || '0.00';
            stakeAmount.value = balance;
        });
    }
    
    // Update estimated reward on input
    if (stakeAmount) {
        stakeAmount.addEventListener('input', (e) => {
            const amount = parseFloat(e.target.value);
            const estimatedRewardEl = document.getElementById('estimatedReward');
            
            if (estimatedRewardEl && amount > 0) {
                // Calculate: amount * 2% / 12 months
                const estimatedReward = (amount * 0.02) / 12;
                estimatedRewardEl.textContent = estimatedReward.toFixed(2) + ' UNF';
            }
        });
    }
    
    // Chart period filters
    const filterBtns = document.querySelectorAll('.chart-filters .filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update chart based on period
            const period = btn.dataset.period;
            updateChartForPeriod(period);
        });
    });
});

/**
 * Update chart for selected period
 */
function updateChartForPeriod(period) {
    // Placeholder - would fetch actual data based on period
    const mockData = {
        '7d': [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6],
        '30d': Array(30).fill(0).map((_, i) => i * 0.05),
        '90d': Array(90).fill(0).map((_, i) => i * 0.03),
        '1y': Array(365).fill(0).map((_, i) => i * 0.01)
    };
    
    if (window.rewardsChart) {
        const data = mockData[period] || mockData['7d'];
        updateChartData(data);
    }
}

// Export functions
window.UnifastDashboard = {
    loadDashboardData,
    updateStats,
    handleStake,
    handleClaim,
    showToast,
    setLoading
};
