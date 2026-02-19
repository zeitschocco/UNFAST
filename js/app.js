/**
 * Unifast Blockchain - App JavaScript
 * UI interactions and animations
 */

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar scroll effect
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(17, 24, 39, 0.98)';
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(17, 24, 39, 0.95)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards
document.querySelectorAll('.feature-card, .token-card, .doc-card, .staking-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Counter animation for stats
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        if (target >= 1000000) {
            element.textContent = (current / 1000000).toFixed(1) + 'M';
        } else if (target >= 1000) {
            element.textContent = (current / 1000).toFixed(1) + 'K';
        } else {
            element.textContent = current.toFixed(0);
        }
    }, 16);
}

// Animate stats when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statValues = entry.target.querySelectorAll('.stat-value');
            statValues.forEach(stat => {
                const text = stat.textContent;
                if (text.includes('APY') || text.includes('%')) {
                    stat.textContent = '2%';
                } else if (text.includes('Max Supply')) {
                    stat.textContent = '10M';
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// Form validation
const stakeInput = document.getElementById('stakeAmount');

if (stakeInput) {
    stakeInput.addEventListener('input', (e) => {
        const value = parseFloat(e.target.value);
        const btn = document.getElementById('stakeBtn');
        
        if (value <= 0 || isNaN(value)) {
            btn.disabled = true;
            btn.style.opacity = '0.5';
        } else {
            btn.disabled = false;
            btn.style.opacity = '1';
        }
    });
}

// Loading states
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

// Format large numbers
function formatLargeNumber(num) {
    if (num >= 1000000000) {
        return (num / 1000000000).toFixed(2) + 'B';
    } else if (num >= 1000000) {
        return (num / 1000000).toFixed(2) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(2) + 'K';
    } else {
        return num.toFixed(2);
    }
}

// Update stats with real data (call this after loading data)
function updateStats(data) {
    const statValues = document.querySelectorAll('.stat-value');
    
    if (data.tvl) {
        statValues[0].textContent = '$' + formatLargeNumber(data.tvl);
    }
    
    if (data.stakers) {
        statValues[1].textContent = formatLargeNumber(data.stakers);
    }
    
    if (data.apy) {
        statValues[2].textContent = data.apy + '%';
    }
}

// Mobile menu toggle (if needed in future)
function toggleMobileMenu() {
    const menu = document.querySelector('.nav-menu');
    menu.classList.toggle('active');
}

// Error handler for Web3 operations
window.addEventListener('error', (e) => {
    console.error('Global error:', e.error);
    
    if (e.error.message && e.error.message.includes('MetaMask')) {
        showToast('Please install MetaMask to use this feature', 'error');
    }
});

// Unhandled promise rejection handler
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled rejection:', e.reason);
    
    if (e.reason && e.reason.code === 4001) {
        showToast('Transaction rejected by user', 'error');
    }
});

// Console welcome message
console.log('%c🚀 Unifast Blockchain', 'color: #6366f1; font-size: 24px; font-weight: bold;');
console.log('%cSecure Staking Platform', 'color: #0ea5e9; font-size: 14px;');
console.log('%cVersion: 1.0.0 | Production Ready', 'color: #10b981; font-size: 12px;');

// Check if running on localhost
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('%c⚠️ Development Mode', 'color: #f59e0b; font-size: 12px;');
    console.log('Contract addresses need to be configured in web3.js');
}

// Performance monitoring
if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
        list.getEntries().forEach((entry) => {
            console.log('Performance:', entry.name, entry.duration + 'ms');
        });
    });
    observer.observe({ entryTypes: ['measure'] });
}

// Track page visibility
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        console.log('Page hidden');
    } else {
        console.log('Page visible');
        // Reload data when page becomes visible
        if (window.UnifastWeb3 && window.UnifastWeb3.loadUserData) {
            window.UnifastWeb3.loadUserData();
        }
    }
});

// Service Worker registration (for PWA support in future)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // navigator.serviceWorker.register('/sw.js').then(registration => {
        //     console.log('SW registered:', registration);
        // }).catch(error => {
        //     console.log('SW registration failed:', error);
        // });
    });
}

// Analytics (placeholder - integrate with your analytics provider)
function trackEvent(eventName, eventData) {
    console.log('Analytics Event:', eventName, eventData);
    // Example: gtag('event', eventName, eventData);
}

// Track page views
trackEvent('page_view', {
    page_title: document.title,
    page_location: window.location.href
});

// Track button clicks
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('button_click', {
            button_text: btn.textContent,
            button_class: btn.className
        });
    });
});

// Initialize tooltips
function initTooltips() {
    document.querySelectorAll('[data-tooltip]').forEach(element => {
        element.addEventListener('mouseenter', (e) => {
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = element.dataset.tooltip;
            document.body.appendChild(tooltip);
            
            const rect = element.getBoundingClientRect();
            tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
            tooltip.style.left = rect.left + (rect.width - tooltip.offsetWidth) / 2 + 'px';
            
            element.dataset.tooltipElement = tooltip;
        });
        
        element.addEventListener('mouseleave', () => {
            if (element.dataset.tooltipElement) {
                element.dataset.tooltipElement.remove();
                delete element.dataset.tooltipElement;
            }
        });
    });
}

initTooltips();

// Add copy to clipboard functionality
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy:', err);
        showToast('Failed to copy', 'error');
    });
}

// Make available globally
window.UnifastApp = {
    setLoading,
    updateStats,
    formatLargeNumber,
    copyToClipboard,
    trackEvent
};
