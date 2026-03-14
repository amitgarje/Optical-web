// Master Product Data
const DEFAULT_PRODUCTS = [
    // Eyeglasses
    { id: 1, brand: 'Ray-Ban', name: 'Classic Aviator', category: 'Eyeglasses', frame: 'Aviator', gender: 'Unisex', price: 2499, rating: 4.5, image: 'images/classic-aviator.png' },
    { id: 2, brand: 'Vincent Chase', name: 'Urban Square', category: 'Eyeglasses', frame: 'Square', gender: 'Men', price: 1899, rating: 4.2, image: 'images/urban-square.png' },
    { id: 3, brand: 'Lenskart Air', name: 'Cat Eye Glam', category: 'Eyeglasses', frame: 'Cat Eye', gender: 'Women', price: 2799, rating: 4.6, image: 'images/cat-eye-glam.png' },
    { id: 4, brand: 'Ray-Ban', name: 'Titanium Flex', category: 'Eyeglasses', frame: 'Rectangle', gender: 'Unisex', price: 5299, rating: 4.9, image: 'images/titanium-flex.png' },
    { id: 5, brand: 'Vincent Chase', name: 'Geometric Edge', category: 'Eyeglasses', frame: 'Geometric', gender: 'Men', price: 2199, rating: 4.3, image: 'images/geometric-edge.png' },
    { id: 6, brand: 'John Jacobs', name: 'Rich Rectangle', category: 'Eyeglasses', frame: 'Rectangle', gender: 'Unisex', price: 3499, rating: 4.7, image: 'images/rich-rectangle.png' },
    { id: 7, brand: 'Lenskart Air', name: 'Flexi Oval', category: 'Eyeglasses', frame: 'Geometric', gender: 'Women', price: 1999, rating: 4.1, image: 'images/Lenskart Air.jpg' },
    { id: 8, brand: 'Vincent Chase', name: 'Sporty Wrap', category: 'Eyeglasses', frame: 'Rectangle', gender: 'Men', price: 2499, rating: 4.4, image: 'images/Vincent Chase.jpg' },

    // Sunglasses
    { id: 101, brand: 'Ray-Ban', name: 'Classic Aviator Sun', category: 'Sunglasses', frame: 'Aviator', gender: 'Unisex', price: 3499, rating: 4.7, image: 'images/classic-aviator.png' },
    { id: 102, brand: 'Oakley', name: 'Sport Shield', category: 'Sunglasses', frame: 'Oversized', gender: 'Men', price: 4199, rating: 4.8, image: 'images/Oakley.jpg' },
    { id: 103, brand: 'John Jacobs', name: 'Retro Round', category: 'Sunglasses', frame: 'Round', gender: 'Unisex', price: 3299, rating: 4.6, image: 'images/John.jpg' },
    { id: 104, brand: 'Vincent Chase', name: 'Oversized Diva', category: 'Sunglasses', frame: 'Oversized', gender: 'Women', price: 3599, rating: 4.5, image: 'images/Vincent Chase.jpg' },

    // Contact Lenses
    { id: 201, brand: 'Bausch & Lomb', name: 'Daily Comfort', category: 'Contact Lenses', frame: 'N/A', gender: 'Unisex', price: 799, rating: 4.4, image: 'images/download.jpg' },
    { id: 202, brand: 'Acuvue', name: 'Moist Daily', category: 'Contact Lenses', frame: 'N/A', gender: 'Unisex', price: 999, rating: 4.6, image: 'images/download (1).jpg' },
    { id: 203, brand: 'FreshLook', name: 'Color Blends', category: 'Contact Lenses', frame: 'N/A', gender: 'Unisex', price: 1199, rating: 4.3, image: 'images/FreshLook.jpg' },

    // Computer Glasses
    { id: 301, brand: 'Vincent Chase', name: 'Blue Block Pro', category: 'Computer Glasses', frame: 'Rectangle', gender: 'Unisex', price: 1499, rating: 4.5, image: 'images/Vincent.png' },
    { id: 302, brand: 'Lenskart Air', name: 'Blue Protect', category: 'Computer Glasses', frame: 'Square', gender: 'Unisex', price: 1799, rating: 4.4, image: 'images/Lenskart.png' },
    { id: 303, brand: 'John Jacobs', name: 'Screen Guard', category: 'Computer Glasses', frame: 'Round', gender: 'Unisex', price: 2199, rating: 4.7, image: 'images/John1.jpg' }
];

// Initialize products with robust merging to prevent stale data
let products = [];
try {
    const stored = JSON.parse(localStorage.getItem('products')) || [];
    // Combine stored products with defaults, ensuring defaults take precedence for existing IDs to apply updates
    const productMap = new Map();
    stored.forEach(p => productMap.set(p.id, p));
    DEFAULT_PRODUCTS.forEach(p => productMap.set(p.id, p)); // Overwrites stored with latest defaults
    products = Array.from(productMap.values()).sort((a, b) => a.id - b.id);
    localStorage.setItem('products', JSON.stringify(products));
} catch (e) {
    products = DEFAULT_PRODUCTS;
}

document.addEventListener('DOMContentLoaded', () => {
    // Global Cart Logic synced with cart.js
    if (typeof updateCartCount === 'function') {
        window.updateCartCount = updateCartCount;
    }

    // Product Rendering Logic
    function renderProducts(category, filters = {}) {
        const grid = document.getElementById('listingGrid');
        if (!grid) return;

        // Use case-insensitive comparison to ensure all products are found
        let filtered = products.filter(p =>
            p.category && p.category.toLowerCase() === category.toLowerCase()
        );

        // Apply filters
        if (filters.brands && filters.brands.length > 0) {
            filtered = filtered.filter(p => filters.brands.includes(p.brand));
        }
        if (filters.shapes && filters.shapes.length > 0) {
            filtered = filtered.filter(p => filters.shapes.includes(p.frame));
        }
        if (filters.genders && filters.genders.length > 0) {
            filtered = filtered.filter(p => filters.genders.includes(p.gender));
        }

        // Update count text
        const countEl = document.querySelector('.listing-header p');
        if (countEl) countEl.textContent = `${filtered.length} products found`;

        grid.innerHTML = '';
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];

        filtered.forEach(product => {
            const isFav = favorites.includes(product.id);
            const card = document.createElement('div');
            card.className = 'col-md-6 col-lg-4';
            card.innerHTML = `
                <div class="product-card h-100 position-relative border rounded p-3 overflow-hidden">
                    <button class="btn btn-sm ${isFav ? 'btn-danger' : 'btn-outline-danger'} position-absolute top-0 end-0 m-2 rounded-circle wishlist-btn" 
                        onclick="toggleFavorite(${product.id}, event)" style="z-index: 10;">
                        <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart"></i>
                    </button>
                    <div onclick="goToProduct(${product.id})" style="cursor:pointer">
                        <div class="product-img-wrapper mb-3 text-center">
                            <img src="${product.image}" alt="${product.name}" class="product-img img-fluid" onerror="this.src='https://placehold.co/300x200?text=${product.name}'">
                        </div>
                        <div class="product-info">
                            <p class="text-primary small fw-bold mb-1">${product.brand}</p>
                            <h6 class="fw-bold mb-1 text-truncate">${product.name}</h6>
                            <p class="text-muted small mb-1">${product.category} | ${product.frame}</p>
                            <div class="d-flex align-items-center mb-1">
                                <span class="text-warning small me-1"><i class="fa-solid fa-star"></i></span>
                                <span class="small fw-bold">${product.rating}</span>
                            </div>
                            <p class="fw-bold fs-5 mb-0">₹${product.price.toLocaleString()}</p>
                        </div>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    // Filter Event Listeners
    function setupFilters(category) {
        const checkboxes = document.querySelectorAll('.form-check-input');
        checkboxes.forEach(cb => {
            cb.addEventListener('change', () => {
                const activeFilters = {
                    brands: Array.from(document.querySelectorAll('[id^="f-br"]:checked')).map(i => i.nextElementSibling.textContent),
                    shapes: Array.from(document.querySelectorAll('[id^="f-sh"]:checked')).map(i => i.nextElementSibling.textContent),
                    genders: Array.from(document.querySelectorAll('[id^="f-gn"]:checked')).map(i => i.nextElementSibling.textContent)
                };
                renderProducts(category, activeFilters);
            });
        });

        window.clearFilters = () => {
            checkboxes.forEach(cb => cb.checked = false);
            renderProducts(category);
        };
    }

    // Initialize based on page category
    const categoryId = document.body.dataset.category;
    if (categoryId) {
        renderProducts(categoryId);
        setupFilters(categoryId);
    }

    // Auth & Navigation State
    function checkAuth() {
        const userStr = localStorage.getItem('user');
        const loginIcon = document.getElementById('login-icon');
        const userDisplay = document.getElementById('user-display');
        const userEmailSpan = document.querySelector('.user-email');

        if (userStr) {
            const user = JSON.parse(userStr);
            if (loginIcon) loginIcon.classList.add('d-none');
            if (userDisplay) {
                userDisplay.classList.remove('d-none');
                if (userEmailSpan) {
                    const name = user.name || user.email.split('@')[0];
                    userEmailSpan.textContent = `Hello, ${name}`;
                }
            }
        } else {
            if (loginIcon) loginIcon.classList.remove('d-none');
            if (userDisplay) userDisplay.classList.add('d-none');
        }
    }

    window.logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('isAdmin');
        window.location.href = 'index.html';
    };

    // Cart logic moved to cart.js


    // Centralized Cart Loader
    window.loadCart = () => {
        const cartContainer = document.getElementById('cartContainer');
        const subtotalEl = document.getElementById('subtotal');
        const finalTotalEl = document.getElementById('finalTotal');
        if (!cartContainer) return;

        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart.length === 0) {
            cartContainer.innerHTML = '<div class="bg-white p-5 text-center rounded shadow-sm"><h4>Your cart is empty</h4><a href="eyeglasses.html" class="btn btn-primary mt-3">Start Shopping</a></div>';
            const summary = document.getElementById('orderSummary');
            if (summary) summary.classList.add('d-none');
            return;
        }

        let total = 0;
        cartContainer.innerHTML = cart.map((item, index) => {
            const itemSubtotal = item.price * item.quantity;
            total += itemSubtotal;
            return `
                <div class="card border-0 shadow-sm mb-3 rounded-4 p-3">
                    <div class="d-flex align-items-center">
                        <img src="${item.image}" class="rounded me-3" style="width: 100px; height: 70px; object-fit: cover;">
                        <div class="flex-grow-1">
                            <h6 class="fw-bold mb-0">${item.name}</h6>
                            <p class="text-primary fw-bold mb-0">₹${item.price.toLocaleString()} x ${item.quantity} = <span class="fs-5">₹${itemSubtotal.toLocaleString()}</span></p>
                        </div>
                        <div class="d-flex align-items-center">
                            <button class="btn btn-sm btn-outline-secondary rounded-circle px-2" onclick="updateQty(${index}, -1)">-</button>
                            <span class="mx-3 fw-bold">${item.quantity}</span>
                            <button class="btn btn-sm btn-outline-secondary rounded-circle px-2" onclick="updateQty(${index}, 1)">+</button>
                        </div>
                        <button class="btn btn-link text-danger ms-3" onclick="removeItem(${index})"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            `;
        }).join('');

        if (subtotalEl) subtotalEl.textContent = `₹${total.toLocaleString()}`;
        if (finalTotalEl) finalTotalEl.textContent = `₹${total.toLocaleString()}`;
    };

    window.updateQty = (idx, change) => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart[idx]) {
            cart[idx].quantity += change;
            if (cart[idx].quantity < 1) cart[idx].quantity = 1;
            localStorage.setItem('cart', JSON.stringify(cart));
            window.loadCart();
            window.updateCartCount();
        }
    };

    window.removeItem = (idx) => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        cart.splice(idx, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        window.loadCart();
        window.updateCartCount();
    };

    // Centralized Checkout Loader
    window.loadCheckout = () => {
        const summaryCont = document.getElementById('summary-items');
        if (!summaryCont) return;

        let checkoutItems = [];
        const singleProduct = JSON.parse(localStorage.getItem('checkoutProduct'));

        if (singleProduct) {
            checkoutItems = [singleProduct];
        } else {
            checkoutItems = JSON.parse(localStorage.getItem('cart')) || [];
        }

        const subtotalEl = document.getElementById('subtotal');
        const finalTotalEl = document.getElementById('final-total');

        summaryCont.innerHTML = '';
        let subtotal = 0;

        if (checkoutItems.length === 0) {
            summaryCont.innerHTML = '<p class="text-muted">Your order summary is empty.</p>';
        } else {
            checkoutItems.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'd-flex justify-content-between mb-2 small';
                itemDiv.innerHTML = `
                    <span class="text-muted"><span class="fw-bold text-dark">${item.name}</span> &times; ${item.quantity}</span>
                    <span class="fw-bold">₹${(item.price * item.quantity).toLocaleString()}</span>
                `;
                summaryCont.appendChild(itemDiv);
                subtotal += item.price * item.quantity;
            });
        }

        if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString()}`;
        if (finalTotalEl) finalTotalEl.textContent = `₹${subtotal.toLocaleString()}`;
    };

    // Global Action Guard
    window.protectedAction = (action) => {
        const user = localStorage.getItem('user');
        if (!user) {
            window.location.href = 'login.html';
            return false;
        }
        action();
        return true;
    };

    // Favorites Logic
    window.toggleFavorite = (productId, event) => {
        if (event) event.stopPropagation();
        protectedAction(() => {
            let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            const index = favorites.indexOf(productId);

            if (index > -1) {
                favorites.splice(index, 1);
            } else {
                if (!favorites.includes(productId)) {
                    favorites.push(productId);
                }
            }
            localStorage.setItem('favorites', JSON.stringify(favorites));

            // Re-render if on a grid page
            if (bodyId) renderProducts(bodyId);
            else if (document.body.id === 'favorites-page') renderFavorites();
        });
    };

    // Search Logic
    const searchInput = document.getElementById('nav-search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            if (query.length > 1) {
                const results = products.filter(p =>
                    p.name.toLowerCase().includes(query) ||
                    p.brand.toLowerCase().includes(query)
                );
                showSearchResults(results);
            } else {
                hideSearchResults();
            }
        });
    }

    function showSearchResults(results) {
        let dropdown = document.getElementById('search-dropdown');
        if (!dropdown) {
            dropdown = document.createElement('div');
            dropdown.id = 'search-dropdown';
            dropdown.className = 'position-absolute bg-white shadow rounded border w-100 mt-1 p-2';
            dropdown.style.zIndex = '1050';
            searchInput.parentElement.appendChild(dropdown);
        }

        if (results.length === 0) {
            dropdown.innerHTML = '<p class="text-muted small m-0 p-2">No products found</p>';
        } else {
            dropdown.innerHTML = results.map(p => `
                <div class="search-item p-2 border-bottom-0 hover-bg-light" style="cursor:pointer" onclick="goToProduct(${p.id})">
                    <div class="d-flex align-items-center">
                        <img src="${p.image}" class="me-2 rounded" style="width: 50px; height: 35px; object-fit: cover;">
                        <div>
                            <p class="mb-0 fw-bold small">${p.name}</p>
                            <p class="mb-0 text-muted smaller">${p.brand} | ₹${p.price}</p>
                        </div>
                    </div>
                </div>
            `).join('');
        }
        dropdown.classList.remove('d-none');
    }

    function hideSearchResults() {
        const dropdown = document.getElementById('search-dropdown');
        if (dropdown) dropdown.classList.add('d-none');
    }

    window.goToProduct = (id) => {
        window.location.href = `product-details.html?id=${id}`;
    };

    // Favorites Page Rendering
    window.renderFavorites = () => {
        const grid = document.getElementById('favoritesGrid');
        if (!grid) return;

        const favIds = JSON.parse(localStorage.getItem('favorites')) || [];
        const favProducts = products.filter(p => favIds.includes(p.id));

        if (favProducts.length === 0) {
            grid.innerHTML = '<div class="col-12 text-center py-5"><h3>Your wishlist is empty</h3><a href="eyeglasses.html" class="btn btn-primary mt-3">Shop Now</a></div>';
            return;
        }

        grid.innerHTML = '';
        favProducts.forEach(product => {
            const card = document.createElement('div');
            card.className = 'col-md-6 col-lg-4';
            card.innerHTML = `
                <div class="product-card h-100 position-relative border rounded p-3">
                    <button class="btn btn-sm btn-danger position-absolute top-0 end-0 m-2" onclick="toggleFavorite(${product.id}, event)">
                        <i class="fa-solid fa-heart"></i>
                    </button>
                    <div class="product-img-wrapper mb-3 text-center" onclick="goToProduct(${product.id})">
                        <img src="${product.image}" class="img-fluid" style="width: 100%; height: 180px; object-fit: contain;">
                    </div>
                    <div class="product-info">
                        <p class="text-primary small fw-bold mb-1">${product.brand}</p>
                        <h6 class="fw-bold mb-1">${product.name}</h6>
                        <p class="fw-bold fs-5 mb-0">₹${product.price}</p>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    };

    checkAuth();
    updateCartCount();

    // Sticky Header
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) navbar.classList.add('shadow');
            else navbar.classList.remove('shadow');
        });
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
