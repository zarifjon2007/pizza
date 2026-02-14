// Product Data - Pizza Images
const products = [
    {
        id: 1,
        name: 'Пепперони',
        desc: 'Классическая пицца с острой колбасой пепперони, моцареллой и томатным соусом',
        price: 600,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=250&h=250&fit=crop',
        badge: 'NEW',
        category: 'pizza'
    },
    {
        id: 2,
        name: 'Маргарита',
        desc: 'Традиционная итальянская пицца с томатным соусом, моцареллой и базиликом',
        price: 450,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=250&h=250&fit=crop',
        badge: 'NEW',
        category: 'pizza'
    },
    {
        id: 3,
        name: 'Четыре сыра',
        desc: 'Пицца с сырным соусом, моцареллой, пармезаном, горгонзолой и чеддером',
        price: 520,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=250&h=250&fit=crop',
        badge: null,
        category: 'pizza'
    },
    {
        id: 4,
        name: 'Гавайская',
        desc: 'Пицца с ветчиной, ананасами, моцареллой и томатным соусом',
        price: 480,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=250&h=250&fit=crop',
        badge: null,
        category: 'pizza'
    },
    {
        id: 5,
        name: 'Мясная',
        desc: 'Пицца с ветчиной, беконом, колбасой, моцареллой и томатным соусом',
        price: 550,
        image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=250&h=250&fit=crop',
        badge: 'NEW',
        category: 'pizza'
    },
    {
        id: 6,
        name: 'Диабло',
        desc: 'Острая пицца с пепперони, халапеньо, моцареллой и острым соусом',
        price: 650,
        image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=250&h=250&fit=crop',
        badge: 'NEW',
        category: 'pizza'
    },
    {
        id: 7,
        name: 'Карбонара',
        desc: 'Пицца с беконом, яйцом, моцареллой и сливочным соусом',
        price: 580,
        image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=250&h=250&fit=crop',
        badge: null,
        category: 'pizza'
    },
    {
        id: 8,
        name: 'Грибная',
        desc: 'Пицца с шампиньонами, лесными грибами, моцареллой и сливочным соусом',
        price: 420,
        image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=250&h=250&fit=crop',
        badge: null,
        category: 'pizza'
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const cartEmpty = document.getElementById('cartEmpty');
const cartFooter = document.getElementById('cartFooter');
const cartTotal = document.getElementById('cartTotal');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notificationText');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartUI();
    initHeroSlider();
});

// Render Products
function renderProducts() {
    if (!productsGrid) return;
    
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card" data-category="${product.category}">
            ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
            <div class="product-img" onclick="showProductModal(${product.id})">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <h3 class="product-title" onclick="showProductModal(${product.id})">${product.name}</h3>
            <p class="product-desc">${product.desc}</p>
            <div class="product-footer">
                <span class="product-price">от ${product.price} ₽</span>
                <button class="btn-add" onclick="addToCart(${product.id})">В корзину</button>
            </div>
        </div>
    `).join('');
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    showNotification('Товар добавлен в корзину!');
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartUI();
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Update Cart UI
function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) {
        cartCount.textContent = `| ${totalItems}`;
    }
    
    // Update cart items
    if (cart.length === 0) {
        if (cartItems) cartItems.style.display = 'none';
        if (cartEmpty) cartEmpty.style.display = 'flex';
        if (cartFooter) cartFooter.style.display = 'none';
    } else {
        if (cartItems) {
            cartItems.style.display = 'block';
            cartItems.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <div class="cart-item-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="cart-item-info">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-price">${item.price * item.quantity} ₽</div>
                    </div>
                    <div class="cart-item-qty">
                        <button class="cart-qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="cart-qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
            `).join('');
        }
        if (cartEmpty) cartEmpty.style.display = 'none';
        if (cartFooter) cartFooter.style.display = 'block';
        
        // Update total
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (cartTotal) {
            cartTotal.textContent = `${total.toLocaleString('ru-RU')} ₽`;
        }
    }
}

// Toggle Cart
function toggleCart() {
    if (cartSidebar && cartOverlay) {
        cartSidebar.classList.toggle('active');
        cartOverlay.classList.toggle('active');
        document.body.style.overflow = cartSidebar.classList.contains('active') ? 'hidden' : '';
    }
}

// Hero Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');

function initHeroSlider() {
    if (slides.length === 0) return;
    
    // Auto slide
    setInterval(() => {
        changeSlide(1);
    }, 5000);
}

function changeSlide(direction) {
    slides[currentSlide].classList.remove('active');
    if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
    
    currentSlide += direction;
    
    if (currentSlide >= slides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = slides.length - 1;
    
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
}

function goToSlide(index) {
    slides[currentSlide].classList.remove('active');
    if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
    
    currentSlide = index;
    
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) dots[currentSlide].classList.add('active');
}

// Mobile Menu
function toggleMobileMenu() {
    const nav = document.getElementById('mainNav');
    if (nav) {
        nav.classList.toggle('active');
    }
}

// Scroll Functions
function scrollToProducts() {
    const productsSection = document.getElementById('pasta');
    if (productsSection) {
        productsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function scrollToPromo() {
    const promoSection = document.getElementById('promo');
    if (promoSection) {
        promoSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Filter by Category
function filterByCategory(category) {
    showNotification(`Фильтр: ${category}`);
    scrollToProducts();
}

// Load More Products
function loadMoreProducts() {
    showNotification('Загрузка дополнительных товаров...');
}

// Show All Promos
function showAllPromos() {
    showNotification('Все акции - в разработке');
}

// Show Promo Details
function showPromoDetails(promoId) {
    showNotification(`Акция: ${promoId}`);
}

// Modals
function showLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) modal.classList.add('active');
}

function closeLoginModal(event) {
    if (event && event.target !== event.currentTarget) return;
    const modal = document.getElementById('loginModal');
    if (modal) modal.classList.remove('active');
}

function showRegisterModal() {
    closeLoginModal();
    showNotification('Регистрация - в разработке');
}

function showForgotModal() {
    closeLoginModal();
    showNotification('Восстановление пароля - в разработке');
}

function handleLogin(event) {
    event.preventDefault();
    closeLoginModal();
    showNotification('Вход выполнен успешно!');
}

function showCallbackModal() {
    const modal = document.getElementById('callbackModal');
    if (modal) modal.classList.add('active');
}

function closeCallbackModal(event) {
    if (event && event.target !== event.currentTarget) return;
    const modal = document.getElementById('callbackModal');
    if (modal) modal.classList.remove('active');
}

function handleCallback(event) {
    event.preventDefault();
    closeCallbackModal();
    showNotification('Заявка отправлена! Мы перезвоним вам.');
}

function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modalBody = document.getElementById('productModalBody');
    const modal = document.getElementById('productModal');
    
    if (modalBody && modal) {
        modalBody.innerHTML = `
            <div class="product-modal-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-modal-info">
                <h2>${product.name}</h2>
                <div class="price">${product.price} ₽</div>
                <p class="desc">${product.desc}</p>
                <button class="btn-submit" onclick="addToCart(${product.id}); closeProductModal();">
                    Добавить в корзину
                </button>
            </div>
        `;
        modal.classList.add('active');
    }
}

function closeProductModal(event) {
    if (event && event.target !== event.currentTarget) return;
    const modal = document.getElementById('productModal');
    if (modal) modal.classList.remove('active');
}

function showCategories() {
    showNotification('Категории - в разработке');
}

function showLegalInfo() {
    showNotification('Правовая информация - в разработке');
}

// Notification
function showNotification(message) {
    if (notification && notificationText) {
        notificationText.textContent = message;
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});
