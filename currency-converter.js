/**
 * AutoSetup Currency Converter
 * Handles currency conversion and display across the website
 */

// Currency exchange rates (relative to USD)
const exchangeRates = {
    'USD': { code: 'USD', symbol: '$', name: 'US Dollar', rate: 1.0 },
    'EUR': { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.92 },
    'INR': { code: 'INR', symbol: '₹', name: 'Indian Rupee', rate: 83.12 },
    'GBP': { code: 'GBP', symbol: '£', name: 'British Pound', rate: 0.79 },
    'JPY': { code: 'JPY', symbol: '¥', name: 'Japanese Yen', rate: 149.50 },
    'AED': { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham', rate: 3.67 },
    'CAD': { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', rate: 1.36 }
};

// Initialize currency from localStorage or default to USD
function initializeCurrency() {
    let currentCurrency = localStorage.getItem('selectedCurrency');
    if (!currentCurrency || !exchangeRates[currentCurrency]) {
        currentCurrency = 'USD';
        localStorage.setItem('selectedCurrency', 'USD');
    }
    updateCurrencyDisplay();
    return currentCurrency;
}

// Get current selected currency
function getCurrentCurrency() {
    return localStorage.getItem('selectedCurrency') || 'USD';
}

// Convert price from USD to selected currency
function convertPrice(priceInUSD, targetCurrency = null) {
    if (!targetCurrency) {
        targetCurrency = getCurrentCurrency();
    }
    
    if (!exchangeRates[targetCurrency]) {
        targetCurrency = 'USD';
    }
    
    const rate = exchangeRates[targetCurrency].rate;
    return Math.round(priceInUSD * rate * 100) / 100;
}

// Format price with currency symbol
function formatPriceWithCurrency(priceInUSD, targetCurrency = null) {
    if (!targetCurrency) {
        targetCurrency = getCurrentCurrency();
    }
    
    const currencyInfo = exchangeRates[targetCurrency];
    const convertedPrice = convertPrice(priceInUSD, targetCurrency);
    
    // Handle special formatting for INR, JPY
    if (targetCurrency === 'INR') {
        return `${currencyInfo.symbol} ${convertedPrice.toLocaleString('en-IN')}`;
    } else if (targetCurrency === 'JPY') {
        return `${currencyInfo.symbol} ${Math.round(convertedPrice)}`;
    } else {
        return `${currencyInfo.symbol} ${convertedPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    }
}

// Set currency and update all prices
function setCurrency(currencyCode) {
    if (!exchangeRates[currencyCode]) {
        console.error('Invalid currency code:', currencyCode);
        return false;
    }
    
    localStorage.setItem('selectedCurrency', currencyCode);
    updateCurrencyDisplay();
    updateAllPrices();
    closeCurrencySelector();
    
    return true;
}

// Update currency display in navbar
function updateCurrencyDisplay() {
    const currency = getCurrentCurrency();
    const currencyInfo = exchangeRates[currency];
    const currencyIcon = document.getElementById('currencyIcon');
    
    if (currencyIcon) {
        currencyIcon.innerHTML = `
            <span class="currency-symbol">${currencyInfo.symbol}</span>
            <span class="currency-code">${currencyInfo.code}</span>
        `;
    }
}

// Open currency selector dropdown
function openCurrencySelector() {
    const selector = document.getElementById('currencySelectorDropdown');
    if (selector) {
        selector.classList.toggle('active');
    }
}

// Close currency selector dropdown
function closeCurrencySelector() {
    const selector = document.getElementById('currencySelectorDropdown');
    if (selector) {
        selector.classList.remove('active');
    }
}

// Update all prices on the page
function updateAllPrices() {
    // Update equipment prices
    const equipmentPrices = document.querySelectorAll('[data-price-usd]');
    equipmentPrices.forEach(element => {
        const priceUSD = parseFloat(element.getAttribute('data-price-usd'));
        if (!isNaN(priceUSD)) {
            element.textContent = formatPriceWithCurrency(priceUSD);
        }
    });
    
    // Update subtotal and totals in cart
    updateCartPrices();
}

// Update cart prices
function updateCartPrices() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cart.length > 0) {
        let subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = 150;
        const tax = Math.round(subtotal * 0.1 * 100) / 100;
        const total = subtotal + shipping + tax;
        
        // Update on cart page if available
        const subtotalElement = document.getElementById('subtotal');
        const shippingElement = document.getElementById('shipping');
        const taxElement = document.getElementById('taxAmount');
        const totalElement = document.getElementById('totalAmount');
        
        if (subtotalElement) subtotalElement.textContent = formatPriceWithCurrency(subtotal);
        if (shippingElement) shippingElement.textContent = formatPriceWithCurrency(shipping);
        if (taxElement) taxElement.textContent = formatPriceWithCurrency(tax);
        if (totalElement) totalElement.textContent = formatPriceWithCurrency(total);
        
        // Update invoice amounts
        const invoiceSubtotal = document.getElementById('invoiceSubtotal');
        const invoiceShipping = document.getElementById('invoiceShipping');
        const invoiceTax = document.getElementById('invoiceTax');
        const invoiceTotal = document.getElementById('invoiceTotal');
        
        if (invoiceSubtotal) invoiceSubtotal.textContent = formatPriceWithCurrency(subtotal);
        if (invoiceShipping) invoiceShipping.textContent = formatPriceWithCurrency(shipping);
        if (invoiceTax) invoiceTax.textContent = formatPriceWithCurrency(tax);
        if (invoiceTotal) invoiceTotal.textContent = formatPriceWithCurrency(total);
    }
}

// Create currency selector HTML
function createCurrencySelector() {
    const selectorHTML = `
        <div class="currency-selector-container">
            <button class="currency-btn" id="currencyToggle" onclick="openCurrencySelector()">
                <span class="currency-icon">💱</span>
                <span class="currency-display" id="currencyIcon">
                    <span class="currency-symbol">$</span>
                    <span class="currency-code">USD</span>
                </span>
            </button>
            
            <div class="currency-dropdown" id="currencySelectorDropdown">
                <div class="currency-dropdown-header">Select Currency</div>
                <div class="currency-options">
    `;
    
    let dropdownHTML = selectorHTML;
    
    Object.entries(exchangeRates).forEach(([code, info]) => {
        dropdownHTML += `
            <button class="currency-option" onclick="setCurrency('${code}')">
                <span class="currency-option-symbol">${info.symbol}</span>
                <span class="currency-option-details">
                    <span class="currency-option-name">${info.name}</span>
                    <span class="currency-option-code">${code}</span>
                </span>
            </button>
        `;
    });
    
    dropdownHTML += `
                </div>
            </div>
        </div>
    `;
    
    return dropdownHTML;
}

// Initialize currency selector on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeCurrency();
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(event) {
        const selector = document.getElementById('currencySelectorDropdown');
        const toggle = document.getElementById('currencyToggle');
        
        if (selector && toggle && !selector.contains(event.target) && !toggle.contains(event.target)) {
            closeCurrencySelector();
        }
    });
});

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        exchangeRates,
        initializeCurrency,
        getCurrentCurrency,
        convertPrice,
        formatPriceWithCurrency,
        setCurrency,
        updateCurrencyDisplay,
        openCurrencySelector,
        closeCurrencySelector,
        updateAllPrices,
        updateCartPrices,
        createCurrencySelector
    };
}
