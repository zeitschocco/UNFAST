/**
 * Unifast Blockchain V2 - Web3 Integration
 * Supports: Tier System, Lock Periods, Auto-Compound, Dynamic APY
 */

// Contract ABIs - V2
const TOKEN_V2_ABI = [
    "function name() view returns (string)",
    "function symbol() view returns (string)",
    "function decimals() view returns (uint8)",
    "function totalSupply() view returns (uint256)",
    "function balanceOf(address) view returns (uint256)",
    "function approve(address spender, uint256 amount) returns (bool)",
    "function allowance(address owner, address spender) view returns (uint256)",
    "function mint(address to, uint256 amount) external",
    "function burn(uint256 amount) external",
    "function pause() external",
    "function unpause() external",
    "function paused() view returns (bool)",
    "function getStats() view returns (uint256,uint256,uint256,uint256,uint256)",
    
    // Events
    "event Transfer(address indexed from, address indexed to, uint256 value)",
    "event Approval(address indexed owner, address indexed spender, uint256 value)"
];

const STAKING_V2_ABI = [
    // View functions
    "function token() view returns (address)",
    "function rewardRateBP() view returns (uint256)",
    "function totalStaked() view returns (uint256)",
    "function stakes(address) view returns (uint256 amount, uint256 since, uint256 accumulatedReward, uint256 lastStakeTime, uint256 lastUnstakeTime, uint256 totalStaked, uint256 totalRewardsEarned, uint256 lockEndTime, bool autoCompound, uint8 tier)",
    "function pendingRewards(address) view returns (uint256)",
    "function getStakeInfo(address) view returns (uint256 amount, uint256 since, uint256 accumulatedReward, uint256 lastStakeTime, uint256 lockEndTime, bool autoCompound, uint8 tier, uint256 totalRewardsEarned)",
    "function getStats() view returns (uint256 _totalStaked, uint256 _totalRewardsDistributed, uint256 _totalUsers, uint256 _averageStake, uint256 _rewardRate)",
    "function getStakersCount() view returns (uint256)",
    "function tierBonusBP(uint8) view returns (uint256)",
    "function lockDurationBonus(uint256) view returns (uint256)",
    
    // State-changing functions
    "function stake(uint256 amount) external",
    "function stakeWithLock(uint256 amount, uint256 lockDays) external",
    "function unstake(uint256 amount) external",
    "function claimRewards() external",
    "function toggleAutoCompound(bool enabled) external",
    "function setRewardRate(uint256 bp) external",
    
    // Events
    "event Staked(address indexed who, uint256 amount, uint256 totalStaked, uint8 tier)",
    "event Unstaked(address indexed who, uint256 amount, uint256 totalStaked)",
    "event RewardPaid(address indexed who, uint256 reward)",
    "event RewardsClaimed(address indexed who, uint256 amount)",
    "event AutoCompoundToggled(address indexed who, bool enabled)",
    "event LockCreated(address indexed who, uint256 endTime, uint256 bonusBP)",
    "event TierUpgraded(address indexed who, uint8 oldTier, uint8 newTier)"
];

// Tier configuration
const TIERS = {
    BRONZE: { id: 0, name: 'Bronze', minStake: 1, maxStake: 1000, bonus: 0, color: '#cd7f32' },
    SILVER: { id: 1, name: 'Silver', minStake: 1001, maxStake: 10000, bonus: 10, color: '#c0c0c0' },
    GOLD: { id: 2, name: 'Gold', minStake: 10001, maxStake: 100000, bonus: 25, color: '#ffd700' },
    PLATINUM: { id: 3, name: 'Platinum', minStake: 100001, maxStake: 1000000, bonus: 50, color: '#e5e4e2' },
    DIAMOND: { id: 4, name: 'Diamond', minStake: 1000001, maxStake: Infinity, bonus: 100, color: '#b9f2ff' }
};

// Lock period configuration
const LOCK_PERIODS = [
    { days: 0, bonus: 0, name: 'Flexible' },
    { days: 30, bonus: 5, name: '1 Month' },
    { days: 90, bonus: 15, name: '3 Months' },
    { days: 180, bonus: 30, name: '6 Months' },
    { days: 365, bonus: 50, name: '1 Year' }
];

// Global state
let provider = null;
let signer = null;
let tokenContract = null;
let stakingContract = null;
let userAddress = null;
let isConnected = false;

// Contract addresses (update after deployment)
const CONTRACT_ADDRESSES = {
    sepolia: {
        token: '0x0000000000000000000000000000000000000000', // Update after deployment
        staking: '0x0000000000000000000000000000000000000000' // Update after deployment
    },
    mainnet: {
        token: '0x0000000000000000000000000000000000000000', // Update after deployment
        staking: '0x0000000000000000000000000000000000000000' // Update after deployment
    },
    localhost: {
        token: '0x0000000000000000000000000000000000000000', // Update after deployment
        staking: '0x0000000000000000000000000000000000000000' // Update after deployment
    }
};

/**
 * Initialize Web3 connection
 */
async function initWeb3() {
    try {
        if (typeof window.ethereum !== 'undefined') {
            provider = new ethers.BrowserProvider(window.ethereum);
            
            // Listen for account changes
            window.ethereum.on('accountsChanged', handleAccountsChanged);
            window.ethereum.on('chainChanged', handleChainChanged);
            
            console.log('✅ Web3 initialized successfully');
            return true;
        } else {
            console.warn('⚠️ MetaMask not installed');
            return false;
        }
    } catch (error) {
        console.error('❌ Web3 initialization error:', error);
        return false;
    }
}

/**
 * Connect wallet
 */
async function connectWallet() {
    try {
        if (!provider) {
            await initWeb3();
        }
        
        const accounts = await provider.send("eth_requestAccounts", []);
        
        if (accounts.length > 0) {
            signer = await provider.getSigner();
            userAddress = await signer.getAddress();
            isConnected = true;
            
            // Initialize contracts
            await initializeContracts();
            
            console.log('✅ Wallet connected:', userAddress);
            return {
                success: true,
                address: userAddress,
                signer: signer
            };
        }
    } catch (error) {
        console.error('❌ Wallet connection error:', error);
        return {
            success: false,
            error: error.message
        };
    }
}

/**
 * Initialize contracts with user address
 */
async function initializeContracts() {
    try {
        const network = await provider.getNetwork();
        const chainId = Number(network.chainId);
        
        // Determine network name
        let networkName = 'localhost';
        if (chainId === 11155111) networkName = 'sepolia';
        else if (chainId === 1) networkName = 'mainnet';
        
        const addresses = CONTRACT_ADDRESSES[networkName];
        
        if (!addresses || addresses.token === '0x0000000000000000000000000000000000000000') {
            console.warn('⚠️ Contract addresses not configured for network:', networkName);
            return false;
        }
        
        // Initialize Token contract
        tokenContract = new ethers.Contract(addresses.token, TOKEN_V2_ABI, signer);
        
        // Initialize Staking contract
        stakingContract = new ethers.Contract(addresses.staking, STAKING_V2_ABI, signer);
        
        console.log('✅ Contracts initialized on', networkName);
        return true;
    } catch (error) {
        console.error('❌ Contract initialization error:', error);
        return false;
    }
}

/**
 * Get token balance
 */
async function getTokenBalance(address = null) {
    try {
        if (!tokenContract) return '0';
        
        const targetAddress = address || userAddress;
        const balance = await tokenContract.balanceOf(targetAddress);
        return ethers.formatEther(balance);
    } catch (error) {
        console.error('❌ Get balance error:', error);
        return '0';
    }
}

/**
 * Get stake info for user
 */
async function getStakeInfo(address = null) {
    try {
        if (!stakingContract) return null;
        
        const targetAddress = address || userAddress;
        const info = await stakingContract.getStakeInfo(targetAddress);
        
        return {
            amount: ethers.formatEther(info.amount),
            since: Number(info.since),
            accumulatedReward: ethers.formatEther(info.accumulatedReward),
            lastStakeTime: Number(info.lastStakeTime),
            lockEndTime: Number(info.lockEndTime),
            autoCompound: info.autoCompound,
            tier: Number(info.tier),
            totalRewardsEarned: ethers.formatEther(info.totalRewardsEarned)
        };
    } catch (error) {
        console.error('❌ Get stake info error:', error);
        return null;
    }
}

/**
 * Get pending rewards
 */
async function getPendingRewards(address = null) {
    try {
        if (!stakingContract) return '0';
        
        const targetAddress = address || userAddress;
        const rewards = await stakingContract.pendingRewards(targetAddress);
        return ethers.formatEther(rewards);
    } catch (error) {
        console.error('❌ Get pending rewards error:', error);
        return '0';
    }
}

/**
 * Approve tokens for staking
 */
async function approveStaking(amount) {
    try {
        if (!tokenContract || !stakingContract) {
            throw new Error('Contracts not initialized');
        }
        
        const stakingAddress = await stakingContract.getAddress();
        const amountWei = ethers.parseEther(amount.toString());
        
        const tx = await tokenContract.approve(stakingAddress, amountWei);
        await tx.wait();
        
        console.log('✅ Approval successful');
        return { success: true, tx: tx.hash };
    } catch (error) {
        console.error('❌ Approval error:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Check allowance
 */
async function checkAllowance() {
    try {
        if (!tokenContract || !stakingContract) return '0';
        
        const stakingAddress = await stakingContract.getAddress();
        const allowance = await tokenContract.allowance(userAddress, stakingAddress);
        return ethers.formatEther(allowance);
    } catch (error) {
        console.error('❌ Check allowance error:', error);
        return '0';
    }
}

/**
 * Stake tokens (without lock)
 */
async function stakeTokens(amount) {
    try {
        if (!stakingContract) {
            throw new Error('Staking contract not initialized');
        }
        
        const amountWei = ethers.parseEther(amount.toString());
        const tx = await stakingContract.stake(amountWei);
        await tx.wait();
        
        console.log('✅ Staking successful, TX:', tx.hash);
        return { success: true, tx: tx.hash };
    } catch (error) {
        console.error('❌ Staking error:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Stake tokens with lock period
 */
async function stakeWithLock(amount, lockDays) {
    try {
        if (!stakingContract) {
            throw new Error('Staking contract not initialized');
        }
        
        const amountWei = ethers.parseEther(amount.toString());
        const tx = await stakingContract.stakeWithLock(amountWei, lockDays);
        await tx.wait();
        
        console.log('✅ Staking with lock successful, TX:', tx.hash);
        return { success: true, tx: tx.hash };
    } catch (error) {
        console.error('❌ Staking with lock error:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Unstake tokens
 */
async function unstakeTokens(amount) {
    try {
        if (!stakingContract) {
            throw new Error('Staking contract not initialized');
        }
        
        const amountWei = ethers.parseEther(amount.toString());
        const tx = await stakingContract.unstake(amountWei);
        await tx.wait();
        
        console.log('✅ Unstaking successful, TX:', tx.hash);
        return { success: true, tx: tx.hash };
    } catch (error) {
        console.error('❌ Unstaking error:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Claim rewards
 */
async function claimRewards() {
    try {
        if (!stakingContract) {
            throw new Error('Staking contract not initialized');
        }
        
        const tx = await stakingContract.claimRewards();
        await tx.wait();
        
        console.log('✅ Rewards claimed, TX:', tx.hash);
        return { success: true, tx: tx.hash };
    } catch (error) {
        console.error('❌ Claim rewards error:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Toggle auto-compound
 */
async function toggleAutoCompound(enabled) {
    try {
        if (!stakingContract) {
            throw new Error('Staking contract not initialized');
        }
        
        const tx = await stakingContract.toggleAutoCompound(enabled);
        await tx.wait();
        
        console.log('✅ Auto-compound toggled:', enabled);
        return { success: true, tx: tx.hash };
    } catch (error) {
        console.error('❌ Toggle auto-compound error:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Calculate tier based on stake amount
 */
function calculateTier(amount) {
    const amountNum = parseFloat(amount);
    
    if (amountNum >= 1000001) return TIERS.DIAMOND;
    if (amountNum >= 100001) return TIERS.PLATINUM;
    if (amountNum >= 10001) return TIERS.GOLD;
    if (amountNum >= 1001) return TIERS.SILVER;
    return TIERS.BRONZE;
}

/**
 * Calculate effective APY with tier and lock bonuses
 */
function calculateEffectiveAPY(baseAPY, tier, lockDays) {
    const tierBonus = tier ? tier.bonus / 100 : 0;
    const lockBonus = LOCK_PERIODS.find(l => l.days === lockDays)?.bonus / 100 || 0;
    
    return baseAPY * (1 + tierBonus + lockBonus);
}

/**
 * Get tier name by ID
 */
function getTierName(tierId) {
    const tier = Object.values(TIERS).find(t => t.id === tierId);
    return tier ? tier.name : 'Unknown';
}

/**
 * Get lock period name by days
 */
function getLockPeriodName(days) {
    const lock = LOCK_PERIODS.find(l => l.days === days);
    return lock ? lock.name : 'Flexible';
}

/**
 * Format timestamp to readable date
 */
function formatDate(timestamp) {
    if (!timestamp || timestamp === 0) return '-';
    return new Date(timestamp * 1000).toLocaleDateString();
}

/**
 * Format timestamp to relative time
 */
function formatRelativeTime(timestamp) {
    if (!timestamp || timestamp === 0) return '-';
    
    const seconds = Math.floor((new Date() - timestamp * 1000) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
}

/**
 * Handle account changes
 */
function handleAccountsChanged(accounts) {
    if (accounts.length === 0) {
        // Wallet disconnected
        isConnected = false;
        userAddress = null;
        console.log('🔌 Wallet disconnected');
        location.reload();
    } else if (accounts[0] !== userAddress) {
        // Account changed
        userAddress = accounts[0];
        console.log('🔄 Account changed to:', userAddress);
        location.reload();
    }
}

/**
 * Handle chain changes
 */
function handleChainChanged(chainId) {
    console.log('🔄 Chain changed to:', chainId);
    location.reload();
}

/**
 * Switch to correct network
 */
async function switchToNetwork(networkName = 'sepolia') {
    const chainIds = {
        localhost: '0x7669fe', // 31337
        sepolia: '0xaa36a7',  // 11155111
        mainnet: '0x1'        // 1
    };
    
    try {
        await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: chainIds[networkName] }],
        });
        return { success: true };
    } catch (error) {
        console.error('❌ Network switch error:', error);
        return { success: false, error: error.message };
    }
}

// Export functions for use in other scripts
window.UnifastV2 = {
    // Connection
    initWeb3,
    connectWallet,
    initializeContracts,
    
    // Read functions
    getTokenBalance,
    getStakeInfo,
    getPendingRewards,
    checkAllowance,
    
    // Write functions
    approveStaking,
    stakeTokens,
    stakeWithLock,
    unstakeTokens,
    claimRewards,
    toggleAutoCompound,
    
    // Utilities
    calculateTier,
    calculateEffectiveAPY,
    getTierName,
    getLockPeriodName,
    formatDate,
    formatRelativeTime,
    switchToNetwork,
    
    // State
    TIERS,
    LOCK_PERIODS,
    CONTRACT_ADDRESSES,
    
    // Getters
    get isConnected() { return isConnected; },
    get userAddress() { return userAddress; },
    get tokenContract() { return tokenContract; },
    get stakingContract() { return stakingContract; }
};

console.log('✅ Unifast V2 Web3 module loaded');
