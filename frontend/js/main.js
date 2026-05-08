// main.js

document.addEventListener('DOMContentLoaded', () => {
    // --- State Management ---
    let cart = JSON.parse(localStorage.getItem('aurelia_cart')) || [];

    // --- DOM Elements ---
    const header = document.getElementById('main-header');
    const cartToggleBtn = document.getElementById('cart-toggle');
    const closeCartBtn = document.getElementById('close-cart');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartCountEl = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPriceEl = document.getElementById('cart-total-price');
    const productGrid = document.getElementById('product-grid');
    
    // Checkout DOM
    const checkoutItemsContainer = document.getElementById('checkout-items-container');
    const checkoutSubtotalEl = document.getElementById('checkout-subtotal');
    const checkoutTotalEl = document.getElementById('checkout-total');

    // --- Initialization ---
    updateCartUI();
    initScrollEffects();
    initIntersectionObservers();

    // Fetch products if on index page
    if (productGrid) {
        fetchProducts();
    }
    
    // Render checkout if on checkout page
    if (checkoutItemsContainer) {
        renderCheckout();
    }

    // --- Event Listeners ---
    if (cartToggleBtn) {
        cartToggleBtn.addEventListener('click', toggleCart);
    }
    if (closeCartBtn) {
        closeCartBtn.addEventListener('click', toggleCart);
    }
    if (cartOverlay) {
        cartOverlay.addEventListener('click', toggleCart);
    }

    // --- Functions ---

    // Scroll Effects (Glassmorphism header)
    function initScrollEffects() {
        if (!header) return;
        
        // Skip scroll effect if header is supposed to be solid (e.g. about page)
        if (header.classList.contains('solid-bg')) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Intersection Observer for fade-in animations
    function initIntersectionObservers() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in-section').forEach(section => {
            observer.observe(section);
        });
    }

    // Cart Drawer Toggle
    function toggleCart(e) {
        if (e) e.preventDefault();
        cartDrawer.classList.toggle('active');
        cartOverlay.classList.toggle('active');
        if (cartDrawer.classList.contains('active')) {
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        } else {
            document.body.style.overflow = '';
        }
    }

    // Fetch Products API
    async function fetchProducts() {
        try {
            // Wait a moment for visual effect (optional)
            // await new Promise(r => setTimeout(r, 500));
            
            // Assume FastAPI is running on localhost:8000
            const response = await fetch('/products');
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            
            const products = await response.json();
            renderProducts(products);
        } catch (error) {
            console.error('Error fetching products:', error);
            productGrid.innerHTML = '<p class="error-msg">Unable to load the collection. Please ensure the backend server is running.</p>';
            
            // Fallback mock data if API fails
            const mockProducts = [
                {
                    id: "item-001",
                    name: "Obsidian Leather Handbag",
                    price: 1850.00,
                    imageUrl: "images/handbag.png",
                    description: "Crafted from premium Italian leather."
                },
                {
                    id: "item-002",
                    name: "Aurelia Chronograph Watch",
                    price: 3200.00,
                    imageUrl: "images/watch.png",
                    description: "Sophisticated mechanical watch."
                },
                {
                    id: "item-003",
                    name: "Gradient Eclipse Sunglasses",
                    price: 450.00,
                    imageUrl: "images/sunglasses.png",
                    description: "Sleek designer sunglasses."
                }
            ];
            // renderProducts(mockProducts); // Uncomment to use mock data on failure
        }
    }

    // Render Products to Grid
    function renderProducts(products) {
        if (!productGrid) return;
        
        productGrid.innerHTML = '';
        
        products.forEach((product, index) => {
            const delay = index * 0.2; // Staggered animation
            const card = document.createElement('div');
            card.className = 'product-card';
            card.style.animationDelay = `${delay}s`;
            
            card.innerHTML = `
                <div class="product-image-container">
                    <img src="${product.imageUrl}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/300x400?text=Product'">
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="add-to-cart-btn" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-image="${product.imageUrl}">Add to Cart</button>
                </div>
            `;
            
            productGrid.appendChild(card);
        });

        // Add event listeners to new buttons
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const product = {
                    id: e.target.dataset.id,
                    name: e.target.dataset.name,
                    price: parseFloat(e.target.dataset.price),
                    imageUrl: e.target.dataset.image,
                    quantity: 1
                };
                addToCart(product);
                toggleCart(); // Open cart when item added
            });
        });
    }

    // Add to Cart Logic
    function addToCart(productToAdd) {
        const existingItem = cart.find(item => item.id === productToAdd.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push(productToAdd);
        }
        
        saveCart();
        updateCartUI();
    }

    // Update Cart Logic
    function updateQuantity(id, change) {
        const itemIndex = cart.findIndex(item => item.id === id);
        
        if (itemIndex > -1) {
            cart[itemIndex].quantity += change;
            
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1);
            }
            
            saveCart();
            updateCartUI();
            if(checkoutItemsContainer) renderCheckout();
        }
    }

    // Remove from Cart
    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        saveCart();
        updateCartUI();
        if(checkoutItemsContainer) renderCheckout();
    }

    // Save to LocalStorage
    function saveCart() {
        localStorage.setItem('aurelia_cart', JSON.stringify(cart));
    }

    // Update Cart UI
    function updateCartUI() {
        if (!cartItemsContainer || !cartCountEl || !cartTotalPriceEl) return;

        // Update Header Count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountEl.textContent = totalItems;
        
        // Update Drawer Content
        cartItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-message">Your cart is currently empty.</p>';
            cartTotalPriceEl.textContent = '0.00';
            return;
        }

        let totalPrice = 0;

        cart.forEach(item => {
            totalPrice += item.price * item.quantity;
            
            const cartItemEl = document.createElement('div');
            cartItemEl.className = 'cart-item';
            cartItemEl.innerHTML = `
                <img src="${item.imageUrl}" alt="${item.name}" class="cart-item-image" onerror="this.src='https://via.placeholder.com/80x100?text=Item'">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="qty-btn minus" data-id="${item.id}">-</button>
                            <span class="qty-display">${item.quantity}</span>
                            <button class="qty-btn plus" data-id="${item.id}">+</button>
                        </div>
                        <button class="remove-btn" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(cartItemEl);
        });

        cartTotalPriceEl.textContent = totalPrice.toFixed(2);

        // Attach Event Listeners to Cart Item Buttons
        document.querySelectorAll('.qty-btn.minus').forEach(btn => {
            btn.addEventListener('click', (e) => updateQuantity(e.target.dataset.id, -1));
        });
        document.querySelectorAll('.qty-btn.plus').forEach(btn => {
            btn.addEventListener('click', (e) => updateQuantity(e.target.dataset.id, 1));
        });
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => removeFromCart(e.target.dataset.id));
        });
    }
    
    // Render Checkout Page Items
    function renderCheckout() {
        if (!checkoutItemsContainer) return;
        
        checkoutItemsContainer.innerHTML = '';
        
        if (cart.length === 0) {
            checkoutItemsContainer.innerHTML = '<p>Your cart is empty. <a href="index.html">Return to shop</a>.</p>';
            checkoutSubtotalEl.textContent = '0.00';
            checkoutTotalEl.textContent = '0.00';
            document.querySelector('.checkout-form-section').style.opacity = '0.5';
            document.querySelector('.checkout-form-section').style.pointerEvents = 'none';
            return;
        }
        
        let subtotal = 0;
        
        cart.forEach(item => {
            subtotal += item.price * item.quantity;
            
            const itemEl = document.createElement('div');
            itemEl.className = 'checkout-item';
            itemEl.innerHTML = `
                <div class="checkout-item-info">
                    <img src="${item.imageUrl}" alt="${item.name}">
                    <div>
                        <h4>${item.name}</h4>
                        <p>Qty: ${item.quantity}</p>
                    </div>
                </div>
                <div class="checkout-item-price">
                    $${(item.price * item.quantity).toFixed(2)}
                </div>
            `;
            checkoutItemsContainer.appendChild(itemEl);
        });
        
        checkoutSubtotalEl.textContent = subtotal.toFixed(2);
        checkoutTotalEl.textContent = subtotal.toFixed(2);
    }
    
    // Checkout Form Submit
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your purchase! Your order is being processed.');
            cart = [];
            saveCart();
            window.location.href = 'index.html';
        });
    }
    
    // Contact Form Submit
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message. Our concierge team will contact you shortly.');
            contactForm.reset();
        });
    }
});
