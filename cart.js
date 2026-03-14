/**
 * Cart Management System for Pancharatna Optics
 * Manages localStorage-based cart operations
 */

// Initialize Cart Count on Load
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
});

/**
 * Get all items currently in the cart
 * @returns {Array} Array of cart items
 */
function getCartItems() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

/**
 * Add a product to the cart
 * @param {Object} product - The product object to add
 * @param {number} quantity - Number of items to add
 */
function addToCart(product, quantity = 1) {
    if (!product) return;

    let cart = getCartItems();

    // Ensure accurate property names for the cart data format requirement
    // format: { id, name, price, image, quantity }
    const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: `https://placehold.co/300x200/e9ecef/003580?text=${product.name.replace(/ /g, '+')}`,
        quantity: quantity
    };

    const existingIndex = cart.findIndex(item => item.id === cartItem.id);

    if (existingIndex > -1) {
        // Increase quantity if already in cart
        cart[existingIndex].quantity += quantity;
    } else {
        // Add new item
        cart.push(cartItem);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    // Show success alert
    showCartAlert("Product added to cart");
}

/**
 * Update the cart icon badge in the navbar
 */
function updateCartCount() {
    const cart = getCartItems();
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    const badge = document.getElementById('cart-count');

    if (badge) {
        badge.textContent = totalItems;
        // Pulse effect for better UX
        badge.classList.add('pulse-animation');
        setTimeout(() => badge.classList.remove('pulse-animation'), 500);
    }
}

/**
 * Add product to cart and redirect to checkout
 * @param {Object} product - Product to buy
 * @param {number} quantity - Quantity
 */
function buyNow(product, quantity = 1) {
    addToCart(product, quantity);
    // Use a small delay for the alert to be visible briefly or skip alert for buy now
    window.location.href = 'checkout.html';
}

/**
 * Internal helper to show a success message
 * @param {string} msg - Message to show
 */
function showCartAlert(msg) {
    // Create alert element if it doesn't exist
    let alertContainer = document.getElementById('cart-alert-container');
    if (!alertContainer) {
        alertContainer = document.createElement('div');
        alertContainer.id = 'cart-alert-container';
        alertContainer.style.cssText = 'position: fixed; top: 20px; right: 20px; z-index: 9999;';
        document.body.appendChild(alertContainer);
    }

    const alertMsg = document.createElement('div');
    alertMsg.className = 'alert alert-success shadow-lg border-0 animate__animated animate__fadeInRight';
    alertMsg.innerHTML = `<i class="fa-solid fa-circle-check me-2"></i> ${msg}`;
    alertContainer.appendChild(alertMsg);

    // Auto remove after 3 seconds
    setTimeout(() => {
        alertMsg.classList.replace('animate__fadeInRight', 'animate__fadeOutRight');
        setTimeout(() => alertMsg.remove(), 500);
    }, 3000);
}

// Export functions to window object for global access
window.addToCart = addToCart;
window.buyNow = buyNow;
window.getCartItems = getCartItems;
window.updateCartCount = updateCartCount;
