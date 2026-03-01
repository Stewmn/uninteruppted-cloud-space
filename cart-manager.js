/**
 * AutoSetup Cart Management System
 * Handles shopping cart operations, local storage, and checkout
 */

// Initialize cart in localStorage if it doesn't exist
function initializeCart() {
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
}

// Get cart from localStorage
function getCart() {
    initializeCart();
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Add item to cart
function addCartItem(productName, price, quantity = 1) {
    const cart = getCart();
    const existingItem = cart.find(item => item.name === productName);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: Date.now(),
            name: productName,
            price: price,
            quantity: quantity
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    return cart;
}

// Remove item from cart
function removeCartItem(itemId) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('cart', JSON.stringify(cart));
    return cart;
}

// Update item quantity
function updateCartItemQuantity(itemId, quantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === itemId);
    
    if (item) {
        if (quantity <= 0) {
            return removeCartItem(itemId);
        }
        item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
    }
    return cart;
}

// Clear entire cart
function clearCart() {
    localStorage.setItem('cart', JSON.stringify([]));
}

// Get cart total
function getCartTotal() {
    const cart = getCart();
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = 150;
    const tax = Math.round(subtotal * 0.1 * 100) / 100;
    const total = subtotal + shipping + tax;

    return {
        subtotal: subtotal,
        shipping: shipping,
        tax: tax,
        total: total,
        itemCount: cart.length
    };
}

// Get cart item count
function getCartItemCount() {
    const cart = getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Format currency
function formatCurrency(amount) {
    return '$' + amount.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Generate invoice number
function generateInvoiceNumber() {
    const prefix = 'INV-' + new Date().getFullYear() + '-';
    const randomNum = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
    return prefix + randomNum;
}

// Generate invoice date
function getInvoiceDate() {
    return new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Save order to localStorage
function saveOrder(orderData) {
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push({
        id: orderData.invoiceNumber,
        date: new Date().getTime(),
        data: orderData
    });
    localStorage.setItem('orders', JSON.stringify(orders));
    return orders;
}

// Get order history
function getOrderHistory() {
    return JSON.parse(localStorage.getItem('orders')) || [];
}

// Validate cart before checkout
function validateCartForCheckout() {
    const cart = getCart();
    
    if (cart.length === 0) {
        return {
            valid: false,
            message: 'Your cart is empty. Please add items before checkout.'
        };
    }

    // Check if all items have valid prices and quantities
    for (let item of cart) {
        if (!item.price || item.price <= 0) {
            return {
                valid: false,
                message: `Invalid price for ${item.name}`
            };
        }
        if (!item.quantity || item.quantity <= 0) {
            return {
                valid: false,
                message: `Invalid quantity for ${item.name}`
            };
        }
    }

    return {
        valid: true,
        message: 'Cart is valid for checkout'
    };
}

// Complete purchase
function completePurchase(customerInfo) {
    const validation = validateCartForCheckout();
    
    if (!validation.valid) {
        return {
            success: false,
            message: validation.message
        };
    }

    const invoiceNumber = generateInvoiceNumber();
    const invoiceDate = getInvoiceDate();
    const totals = getCartTotal();
    const cart = getCart();

    const orderData = {
        invoiceNumber: invoiceNumber,
        invoiceDate: invoiceDate,
        customerInfo: customerInfo,
        items: cart,
        totals: totals,
        status: 'pending',
        purchaseDate: new Date().getTime()
    };

    saveOrder(orderData);
    clearCart();

    return {
        success: true,
        message: 'Purchase completed successfully!',
        order: orderData
    };
}

// Export functions for use in HTML pages
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeCart,
        getCart,
        addCartItem,
        removeCartItem,
        updateCartItemQuantity,
        clearCart,
        getCartTotal,
        getCartItemCount,
        formatCurrency,
        generateInvoiceNumber,
        getInvoiceDate,
        saveOrder,
        getOrderHistory,
        validateCartForCheckout,
        completePurchase
    };
}
