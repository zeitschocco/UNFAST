/**
 * Unifast Blockchain - Web3 Integration
 * Handles wallet connection and smart contract interactions
 */

// Contract ABIs
const TOKEN_ABI = [
    "function balanceOf(address owner) view returns (uint256)",
    "function approve(address spender, uint256 amount) returns (bool)",
    "function allowance(address owner, address spender) view returns (uint256)",
    "function decimals() view returns (uint8)",
    "function transfer(address to, uint256 amount) returns (bool)",
    "function mint(address to, uint256 amount) external",
    "event Approval(address indexed owner, address indexed spender, uint256 value)",
    "event Transfer(address indexed from, address indexed to, uint256 value)"
];

const STAKING_ABI = [
    "function stake(uint256 amount) external",
    "function unstake(uint256 amount) external",
    "function claimRewards() external",
    "function pendingRewards(address who) external view returns (uint256)",
    "function getStakeInfo(address who) external view returns (uint256 amount, uint256 since, uint256 accumulatedReward, uint256 lastStakeTime)",
    "function totalStaked() external view returns (uint256)",
    "function rewardRateBP() external view returns (uint256)",
    "function MIN_STAKE_AMOUNT() external view returns (uint256)",
    "function MIN_STAKE_DURATION() external view returns (uint256)",
    "event Staked(address indexed who, uint256 amount, uint256 totalStaked)",
    "event Unstaked(address indexed who, uint256 amount, uint256 totalStaked)",
    "event RewardPaid(address indexed who, uint256 reward)",
    "event RewardsClaimed(address indexed who, uint256 amount)"
];

// Contract addresses (UPDATE THESE AFTER DEPLOYMENT)
const CONTRACT_ADDRESSES = {
    mainnet: {
        token: "0x0000000000000000000000000000000000000000",
        staking: "0x0000000000000000000000000000000000000000"
    },
    sepolia: {
        token: "0x09Cc3AF5bf23b313a16854Eac1BFa2a4dA094009",
        staking: "0xb164b239E6Ff88f53B6e022b21003C73C7c359e4"
    }
};

// Web3 State
let provider = null;
let signer = null;
let tokenContract = null;
let stakingContract = null;
let userAddress = null;
let chainId = null;

/**
 * Initialize Web3 connection
 */
async function initWeb3() {
    try {
        // Check if MetaMask is installed
        if (typeof window.ethereum !== 'undefined') {
            console.log('✅ MetaMask detected!');
            provider = new ethers.providers.Web3Provider(window.ethereum);
            
            // Listen for account changes
            window.ethereum.on('accountsChanged', handleAccountsChanged);
            window.ethereum.on('chainChanged', handleChainChanged);
            
            return true;
        } else {
            console.warn('⚠️ MetaMask not installed');
            showToast('Please install MetaMask wallet!', 'error');
            return false;
        }
    } catch (error) {
        console.error('❌ Web3 initialization error:', error);
        showToast('Web3 initialization failed: ' + error.message, 'error');
        return false;
    }
}

/**
 * Connect wallet
 */
async function connectWallet() {
    console.log(' Connecting wallet...');
    
    try {
        if (!provider) {
            const initialized = await initWeb3();
            if (!initialized) {
                return false;
            }
        }
        
        // Request account access
        console.log('📡 Requesting account access...');
        const accounts = await provider.send("eth_requestAccounts", []);
        
        if (accounts.length === 0) {
            throw new Error('No accounts found');
        }
        
        signer = provider.getSigner();
        userAddress = accounts[0];
        chainId = await getChainId();
        
        console.log('✅ Wallet connected:', userAddress);
        console.log('📡 Chain ID:', chainId);
        
        // Initialize contracts
        await initializeContracts();
        
        // Update UI
        updateConnectButton();
        await loadUserData();
        
        showToast('Wallet connected!', 'success');
        
        return true;
    } catch (error) {
        console.error('❌ Connection error:', error);
        
        if (error.code === 4001) {
            showToast('Connection rejected by user', 'error');
        } else if (error.message.includes('MetaMask')) {
            showToast('MetaMask is not installed. Please install it!', 'error');
        } else {
            showToast('Connection failed: ' + error.message, 'error');
        }
        
        return false;
    }
}

/**
 * Initialize contract instances
 */
async function initializeContracts() {
    try {
        const network = await provider.getNetwork();
        const networkName = network.name === 'mainnet' ? 'mainnet' : 'sepolia';
        
        const addresses = CONTRACT_ADDRESSES[networkName];
        
        if (!addresses || !addresses.token || !addresses.staking) {
            console.warn('⚠️ Contract addresses not configured for', networkName);
            return;
        }
        
        tokenContract = new ethers.Contract(addresses.token, TOKEN_ABI, signer);
        stakingContract = new ethers.Contract(addresses.staking, STAKING_ABI, signer);
        
        console.log('✅ Contracts initialized:', {
            token: addresses.token,
            staking: addresses.staking
        });
    } catch (error) {
        console.error('❌ Contract initialization error:', error);
    }
}

/**
 * Get chain ID
 */
async function getChainId() {
    const network = await provider.getNetwork();
    return network.chainId;
}

/**
 * Load user data
 */
async function loadUserData() {
    if (!tokenContract || !stakingContract || !userAddress) return;
    
    try {
        // Load token balance
        const balance = await tokenContract.balanceOf(userAddress);
        const decimals = await tokenContract.decimals();
        const balanceFormatted = ethers.utils.formatUnits(balance, decimals);
        
        document.getElementById('userBalance').textContent = formatNumber(balanceFormatted);
        
        // Load staking info
        const stakeInfo = await stakingContract.getStakeInfo(userAddress);
        const stakedAmount = ethers.utils.formatUnits(stakeInfo.amount, decimals);
        const accumulatedReward = ethers.utils.formatUnits(stakeInfo.accumulatedReward, decimals);
        
        document.getElementById('stakedAmount').textContent = formatNumber(stakedAmount) + ' UNF';
        document.getElementById('accumulatedRewards').textContent = formatNumber(accumulatedReward) + ' UNF';
        
        // Load pending rewards
        const pending = await stakingContract.pendingRewards(userAddress);
        const pendingFormatted = ethers.utils.formatUnits(pending, decimals);
        document.getElementById('pendingRewards').textContent = formatNumber(pendingFormatted) + ' UNF';
        
        // Calculate stake duration
        if (stakeInfo.since.gt(0)) {
            const now = Math.floor(Date.now() / 1000);
            const duration = now - stakeInfo.since.toNumber();
            const days = Math.floor(duration / 86400);
            document.getElementById('stakeDuration').textContent = `${days} days`;
        }
        
        console.log('✅ User data loaded');
    } catch (error) {
        console.error('❌ Error loading user data:', error);
    }
}

/**
 * Stake tokens
 */
async function stakeTokens(amount) {
    if (!stakingContract || !tokenContract) {
        showToast('Contracts not initialized', 'error');
        return;
    }
    
    try {
        const decimals = await tokenContract.decimals();
        const amountWei = ethers.utils.parseUnits(amount.toString(), decimals);
        
        // Check allowance
        const allowance = await tokenContract.allowance(userAddress, stakingContract.address);
        
        if (allowance.lt(amountWei)) {
            // Approve first
            showToast('Approving tokens...', 'info');
            const approveTx = await tokenContract.approve(stakingContract.address, amountWei);
            await approveTx.wait();
            showToast('Approval confirmed!', 'success');
        }
        
        // Stake
        showToast('Staking tokens...', 'info');
        const stakeTx = await stakingContract.stake(amountWei);
        await stakeTx.wait();
        
        showToast('Staking successful!', 'success');
        await loadUserData();
        
        return true;
    } catch (error) {
        console.error('❌ Staking error:', error);
        showToast('Staking failed: ' + error.message, 'error');
        return false;
    }
}

/**
 * Unstake tokens
 */
async function unstakeTokens(amount) {
    if (!stakingContract) {
        showToast('Contracts not initialized', 'error');
        return;
    }
    
    try {
        const decimals = await tokenContract.decimals();
        const amountWei = ethers.utils.parseUnits(amount.toString(), decimals);
        
        showToast('Unstaking tokens...', 'info');
        const unstakeTx = await stakingContract.unstake(amountWei);
        await unstakeTx.wait();
        
        showToast('Unstaking successful!', 'success');
        await loadUserData();
        
        return true;
    } catch (error) {
        console.error('❌ Unstaking error:', error);
        showToast('Unstaking failed: ' + error.message, 'error');
        return false;
    }
}

/**
 * Claim rewards
 */
async function claimRewards() {
    if (!stakingContract) {
        showToast('Contracts not initialized', 'error');
        return;
    }
    
    try {
        showToast('Claiming rewards...', 'info');
        const claimTx = await stakingContract.claimRewards();
        await claimTx.wait();
        
        showToast('Rewards claimed!', 'success');
        await loadUserData();
        
        return true;
    } catch (error) {
        console.error('❌ Claim error:', error);
        showToast('Claim failed: ' + error.message, 'error');
        return false;
    }
}

/**
 * Handle account changes
 */
function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
        // User disconnected
        disconnectWallet();
    } else if (accounts[0] !== userAddress) {
        // User switched accounts
        userAddress = accounts[0];
        loadUserData();
    }
}

/**
 * Handle chain changes
 */
async function handleChainChanged() {
    window.location.reload();
}

/**
 * Update connect button
 */
function updateConnectButton() {
    const btn = document.getElementById('connectWallet');
    if (userAddress) {
        btn.classList.add('connected');
        btn.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>${shortenAddress(userAddress)}</span>
        `;
    } else {
        btn.classList.remove('connected');
        btn.innerHTML = `
            <i class="fas fa-wallet"></i>
            <span>Connect Wallet</span>
        `;
    }
}

/**
 * Disconnect wallet
 */
function disconnectWallet() {
    provider = null;
    signer = null;
    tokenContract = null;
    stakingContract = null;
    userAddress = null;
    chainId = null;
    
    updateConnectButton();
    
    // Reset UI
    document.getElementById('userBalance').textContent = '0.00';
    document.getElementById('stakedAmount').textContent = '0.00 UNF';
    document.getElementById('pendingRewards').textContent = '0.00 UNF';
    document.getElementById('accumulatedRewards').textContent = '0.00 UNF';
    document.getElementById('stakeDuration').textContent = '0 days';
    
    showToast('Wallet disconnected', 'info');
}

/**
 * Show toast notification
 */
function showToast(message, type = 'info') {
    const toast = document.getElementById('walletToast');
    const toastMessage = document.getElementById('toastMessage');
    const icon = toast.querySelector('i');
    
    toastMessage.textContent = message;
    
    // Set icon based on type
    switch(type) {
        case 'success':
            icon.className = 'fas fa-check-circle';
            icon.style.color = '#10b981';
            break;
        case 'error':
            icon.className = 'fas fa-exclamation-circle';
            icon.style.color = '#ef4444';
            break;
        case 'info':
        default:
            icon.className = 'fas fa-info-circle';
            icon.style.color = '#0ea5e9';
            break;
    }
    
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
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

/**
 * Shorten address
 */
function shortenAddress(address) {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', async () => {
    await initWeb3();
    
    // Setup event listeners
    document.getElementById('connectWallet').addEventListener('click', connectWallet);
    
    document.getElementById('stakeBtn').addEventListener('click', async () => {
        const amount = document.getElementById('stakeAmount').value;
        if (!amount || amount <= 0) {
            showToast('Please enter a valid amount', 'error');
            return;
        }
        await stakeTokens(amount);
    });
    
    document.getElementById('claimBtn').addEventListener('click', async () => {
        await claimRewards();
    });
    
    document.getElementById('unstakeBtn').addEventListener('click', async () => {
        const stakeInfo = await stakingContract?.getStakeInfo(userAddress);
        if (!stakeInfo || stakeInfo.amount.eq(0)) {
            showToast('No staked tokens', 'error');
            return;
        }
        const decimals = await tokenContract.decimals();
        const amount = ethers.utils.formatUnits(stakeInfo.amount, decimals);
        await unstakeTokens(amount);
    });
    
    document.querySelector('.btn-max').addEventListener('click', async () => {
        const balance = document.getElementById('userBalance').textContent;
        document.getElementById('stakeAmount').value = balance;
    });
});

// Export functions for global access
window.UnifastWeb3 = {
    connectWallet,
    disconnectWallet,
    stakeTokens,
    unstakeTokens,
    claimRewards,
    loadUserData
};
