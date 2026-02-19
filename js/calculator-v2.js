/**
 * Unifast Blockchain V2 - APY Calculator
 * Calculate effective APY based on stake amount and lock period
 */

document.addEventListener('DOMContentLoaded', () => {
    const calcAmount = document.getElementById('calcAmount');
    const calcLock = document.getElementById('calcLock');
    const calcTier = document.getElementById('calcTier');
    const calcTierBonus = document.getElementById('calcTierBonus');
    const calcLockBonus = document.getElementById('calcLockBonus');
    const calcTotalAPY = document.getElementById('calcTotalAPY');
    
    const BASE_APY = 2.0;
    
    // Tier configuration
    const TIERS = {
        BRONZE: { min: 1, max: 1000, bonus: 0, name: 'Bronze' },
        SILVER: { min: 1001, max: 10000, bonus: 10, name: 'Silver' },
        GOLD: { min: 10001, max: 100000, bonus: 25, name: 'Gold' },
        PLATINUM: { min: 100001, max: 1000000, bonus: 50, name: 'Platinum' },
        DIAMOND: { min: 1000001, max: Infinity, bonus: 100, name: 'Diamond' }
    };
    
    // Lock bonuses
    const LOCK_BONUSES = {
        0: 0,
        30: 5,
        90: 15,
        180: 30,
        365: 50
    };
    
    /**
     * Calculate tier based on amount
     */
    function getTier(amount) {
        if (amount >= TIERS.DIAMOND.min) return TIERS.DIAMOND;
        if (amount >= TIERS.PLATINUM.min) return TIERS.PLATINUM;
        if (amount >= TIERS.GOLD.min) return TIERS.GOLD;
        if (amount >= TIERS.SILVER.min) return TIERS.SILVER;
        return TIERS.BRONZE;
    }
    
    /**
     * Update calculator display
     */
    function updateCalculator() {
        const amount = parseFloat(calcAmount?.value || '0');
        const lockDays = parseInt(calcLock?.value || '0');
        
        if (amount <= 0) {
            return;
        }
        
        // Get tier
        const tier = getTier(amount);
        
        // Get bonuses
        const tierBonus = tier.bonus;
        const lockBonus = LOCK_BONUSES[lockDays] || 0;
        
        // Calculate effective APY
        const effectiveAPY = BASE_APY * (1 + tierBonus / 100 + lockBonus / 100);
        
        // Update display
        if (calcTier) calcTier.textContent = tier.name;
        if (calcTierBonus) calcTierBonus.textContent = `+${tierBonus}%`;
        if (calcLockBonus) calcLockBonus.textContent = `+${lockBonus}%`;
        if (calcTotalAPY) calcTotalAPY.textContent = `${effectiveAPY.toFixed(1)}%`;
    }
    
    // Event listeners
    if (calcAmount) {
        calcAmount.addEventListener('input', updateCalculator);
    }
    
    if (calcLock) {
        calcLock.addEventListener('change', updateCalculator);
    }
    
    // Initial calculation
    updateCalculator();
});

/**
 * Global calculator function for external use
 */
window.UnifastCalculator = {
    calculateAPY: function(amount, lockDays) {
        const BASE_APY = 2.0;
        
        const TIERS = {
            BRONZE: { min: 1, max: 1000, bonus: 0 },
            SILVER: { min: 1001, max: 10000, bonus: 10 },
            GOLD: { min: 10001, max: 100000, bonus: 25 },
            PLATINUM: { min: 100001, max: 1000000, bonus: 50 },
            DIAMOND: { min: 1000001, max: Infinity, bonus: 100 }
        };
        
        const LOCK_BONUSES = {
            0: 0,
            30: 5,
            90: 15,
            180: 30,
            365: 50
        };
        
        // Get tier
        let tier = TIERS.BRONZE;
        if (amount >= TIERS.DIAMOND.min) tier = TIERS.DIAMOND;
        else if (amount >= TIERS.PLATINUM.min) tier = TIERS.PLATINUM;
        else if (amount >= TIERS.GOLD.min) tier = TIERS.GOLD;
        else if (amount >= TIERS.SILVER.min) tier = TIERS.SILVER;
        
        // Calculate APY
        const tierBonus = tier.bonus / 100;
        const lockBonus = (LOCK_BONUSES[lockDays] || 0) / 100;
        const effectiveAPY = BASE_APY * (1 + tierBonus + lockBonus);
        
        return {
            tier: tier,
            tierBonus: tier.bonus,
            lockBonus: LOCK_BONUSES[lockDays] || 0,
            effectiveAPY: effectiveAPY
        };
    }
};
