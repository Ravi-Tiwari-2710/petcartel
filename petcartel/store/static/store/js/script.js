let cartItems = [];

document.addEventListener('DOMContentLoaded', () => {
    // Initial render of cart count
    updateCartCount();

    // Event listener for navigation and other page-changing elements
    document.body.addEventListener('click', (event) => {
        const target = event.target;

        // Handle navigation links (header, footer) - let default link behavior handle it
        if (target.matches('.nav-link') || target.closest('.logo')) {
            // For .nav-link and logo, let the default href handle navigation
            return; 
        }

        // Handle buttons with data-page attributes (e.g., hero section buttons, auth buttons)
        if (target.matches('.btn[data-page]')) {
            event.preventDefault(); // Prevent default button action if it's a submit button
            const pageName = target.dataset.page;
            if (pageName) {
                if (pageName === 'home') {
                    window.location.href = '/';
                } else if (pageName === 'shop') {
                    window.location.href = '/shop/';
                } else if (pageName === 'services') {
                    window.location.href = '/services/';
                } else if (pageName === 'about') {
                    window.location.href = '/about/';
                } else if (pageName === 'contact') {
                    window.location.href = '/contact/';
                } else if (pageName === 'cart') {
                    window.location.href = '/cart/';
                } else if (pageName === 'login') {
                    window.location.href = '/accounts/login/';
                } else if (pageName === 'signup') {
                    window.location.href = '/accounts/signup/';
                } else if (pageName === 'logout') {
                    window.location.href = '/accounts/logout/';
                }
            }
        }

        // Handle mobile menu toggle
        if (target.matches('.mobile-menu-btn')) {
            toggleMobileMenu();
        }

        // Handle cart button (now a full page redirect)
        if (target.matches('.cart-btn')) {
            window.location.href = '/cart/';
        }

        // Handle service booking buttons
        if (target.matches('.service-card .btn-primary[data-service]')) {
            const serviceName = target.dataset.service;
            const servicePrice = parseFloat(target.dataset.price);
            bookService(serviceName, servicePrice);
        }

        // Handle product filter chips (now a full page redirect with query params)
        if (target.matches('.filter-chip[data-category]')) {
            const category = target.dataset.category;
            window.location.href = `/shop/?category=${category}`;
        }

        // Handle add to cart buttons
        if (target.matches('.add-cart-btn[data-product-name]')) {
            const productName = target.dataset.productName;
            const price = parseFloat(target.dataset.price);
            addToCart(productName, price);
        }

        // Handle cart quantity update buttons (these will need AJAX or form submission in MPA)
        if (target.matches('.qty-btn[data-action]')) {
            const index = parseInt(target.dataset.index);
            const change = target.dataset.action === 'increase' ? 1 : -1;
            updateQuantity(index, change);
        }

        // Handle remove from cart buttons (these will need AJAX or form submission in MPA)
        if (target.matches('.remove-btn')) {
            const index = parseInt(target.dataset.index);
            removeFromCart(index);
        }

        // Handle promo code button (will need AJAX or form submission in MPA)
        if (target.matches('.promo-code button')) {
            applyPromo();
        }

        // Handle proceed to checkout button (will need AJAX or form submission in MPA)
        if (target.matches('.cart-summary .btn-primary')) {
            proceedToCheckout();
        }

        // Handle modal close button
        if (target.matches('.modal-close')) {
            closeModal();
        }

        // Handle confirm booking button in modal
        if (target.matches('#serviceModal .btn-primary')) {
            confirmBooking();
        }
    });

    // Close modal on outside click
    document.getElementById('serviceModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

    // Contact Form Submit (now a full page form submission)
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission for now
            console.log('✓ Message Sent!\n\nThank you for contacting Pet Cartel. Our team will get back to you within 24 hours.\n\nFor urgent matters, please call: +91-98765-43210');
            e.target.reset();
            // In a real MPA, this would submit to a Django view that handles the form
        });
    }

    // Header scroll effect
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 30px rgba(0,0,0,0.15)';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        }
    });
    // Product Search Suggestions (for shop page)
    const searchInput = document.querySelector('.filter-form .search-input');
    const filterForm = document.querySelector('.filter-form');
    let suggestionsTimeout;

    if (searchInput && filterForm) {
        const suggestionsContainer = document.createElement('div');
        suggestionsContainer.classList.add('suggestions-dropdown');
        searchInput.parentNode.insertBefore(suggestionsContainer, searchInput.nextSibling);

        searchInput.addEventListener('input', () => {
            clearTimeout(suggestionsTimeout);
            const query = searchInput.value.trim();

            if (query.length > 1) {
                suggestionsTimeout = setTimeout(() => {
                    fetch(`/product-suggestions/?q=${query}`)
                        .then(response => response.json())
                        .then(data => {
                            suggestionsContainer.innerHTML = '';
                            if (data.length > 0) {
                                data.forEach(suggestion => {
                                    const item = document.createElement('div');
                                    item.classList.add('suggestion-item');
                                    item.textContent = suggestion;
                                    item.addEventListener('click', () => {
                                        searchInput.value = suggestion;
                                        suggestionsContainer.innerHTML = '';
                                        filterForm.submit(); // Submit the form after selecting a suggestion
                                    });
                                    suggestionsContainer.appendChild(item);
                                });
                            } else {
                                suggestionsContainer.innerHTML = '<div class="suggestion-item no-results">No suggestions</div>';
                            }
                        })
                        .catch(error => console.error('Error fetching suggestions:', error));
                }, 300); // Debounce time
            } else {
                suggestionsContainer.innerHTML = '';
            }
        });

        // Close suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !suggestionsContainer.contains(e.target)) {
                suggestionsContainer.innerHTML = '';
            }
        });
    }
});

// Toggle Mobile Menu
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// The navigateTo function is no longer needed for SPA navigation, but its logic is now inline in the event listener.
// The original navigateTo function is removed.

// Add to Cart (will need to be updated for MPA - e.g., AJAX or form submission)
function addToCart(productName, price) {
    // For MPA, this would typically involve an AJAX call to a Django view
    // that adds the item to a session-based cart or database cart.
    console.log(`✓ ${productName} added to cart!\nPrice: ₹${price}`);
    // For now, just update the badge visually (not persistent across pages)
    let currentCartCount = parseInt(document.getElementById('cart-count').textContent);
    document.getElementById('cart-count').textContent = currentCartCount + 1;
    const badge = document.getElementById('cart-count');
    badge.style.transform = 'scale(1.3)';
    setTimeout(() => {
        badge.style.transform = 'scale(1)';
    }, 300);
}

// Update Cart Count (now only for visual update on current page)
function updateCartCount() {
    // In MPA, this would typically fetch the actual cart count from the server
    // For now, it just initializes to 0 or updates based on local JS actions
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        // If cart items are stored in local storage, retrieve them here
        // For now, it remains a simple counter
        cartCountElement.textContent = 0; // Reset or fetch from server
    }
}

// Open Cart (now a full page redirect)
// function openCart() { /* Logic moved inline */ }

// Render Cart (this function is now largely obsolete for MPA, as cart.html will be rendered by Django)
// function renderCart() { /* Logic moved to Django template or will be re-implemented with AJAX */ }

// Update Quantity (will need AJAX or form submission in MPA)
function updateQuantity(index, change) {
    console.log(`Update quantity for item at index ${index} by ${change}`);
    // This would typically involve an AJAX call to update the cart on the server
    // For now, it's a placeholder.
}

// Remove from Cart (will need AJAX or form submission in MPA)
function removeFromCart(index) {
    console.log(`Remove item at index ${index}`);
    // This would typically involve an AJAX call to remove the item from the cart on the server
    // For now, it's a placeholder.
}

// Apply Promo Code (will need AJAX or form submission in MPA)
function applyPromo() {
    const promoInput = document.getElementById('promoInput');
    const code = promoInput.value.toUpperCase();
    const promoCodes = {
        'CARTEL400': 400,
        'HFAR8': 200,
        'HSHB6': 150,
        'WHKS6': 100
    };
    if (promoCodes[code]) {
        console.log(`✓ Promo code applied!\n\nYou saved ₹${promoCodes[code]}!`);
        promoInput.value = '';
    } else {
        console.log('❌ Invalid promo code');
    }
    // This would typically involve an AJAX call to apply the promo code on the server
}

// Proceed to Checkout (will need AJAX or form submission in MPA)
function proceedToCheckout() {
    console.log(`Proceeding to checkout...`);
    // This would typically involve redirecting to a Django checkout view
}

// Book Service (modal logic remains, but confirmation might involve AJAX)
let currentService = { name: '', price: 0 };
function bookService(serviceName, price) {
    currentService = { name: serviceName, price: price };
    document.getElementById('service-name').textContent = serviceName;
    document.getElementById('service-price').textContent = price;
    document.getElementById('serviceModal').classList.add('active');
}

// Confirm Booking (will need AJAX or form submission in MPA)
function confirmBooking() {
    console.log(`✓ Booking Confirmed!\n\nService: ${currentService.name}\nPrice: ₹${currentService.price}\n\nOur team will contact you within 10 minutes!\n\nThank you for choosing Pet Cartel! 🐾`);
    closeModal();
    // This would typically involve an AJAX call to submit the booking to a Django view
}

// Close Modal
function closeModal() {
    document.getElementById('serviceModal').classList.remove('active');
}

// Filter Products (now a full page redirect with query params)
function filterProducts(category, clickedButton) {
    // This function is now largely obsolete as filtering is handled by Django view and full page reload
    // The logic for setting active class on filter chips is now handled by Django template
    console.log(`Filtering products by category: ${category}`);
}