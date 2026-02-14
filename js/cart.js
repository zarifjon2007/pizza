// Cart Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Quantity buttons functionality
    const qtyBtns = document.querySelectorAll('.qty-btn');
    
    qtyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const cartItem = this.closest('.cart-item');
            const qtyValue = cartItem.querySelector('.qty-value');
            let currentQty = parseInt(qtyValue.textContent);
            
            if (this.classList.contains('minus')) {
                if (currentQty > 1) {
                    currentQty--;
                }
            } else if (this.classList.contains('plus')) {
                currentQty++;
            }
            
            qtyValue.textContent = currentQty;
            updateCartTotal();
        });
    });
    
    // Remove item functionality
    const removeBtns = document.querySelectorAll('.item-remove');
    
    removeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const cartItem = this.closest('.cart-item');
            cartItem.style.opacity = '0';
            cartItem.style.transform = 'translateX(100px)';
            
            setTimeout(() => {
                cartItem.remove();
                updateCartTotal();
                updateCartCount();
            }, 300);
        });
    });
    
    // Promo code functionality
    const promoInput = document.querySelector('.promo-input');
    const promoBtn = document.querySelector('.btn-promo-apply');
    
    if (promoBtn) {
        promoBtn.addEventListener('click', function() {
            const code = promoInput.value.trim();
            if (code) {
                // Show success message
                this.textContent = 'Применено!';
                this.style.backgroundColor = '#4CAF50';
                this.style.color = '#fff';
                
                setTimeout(() => {
                    this.textContent = 'Применить';
                    this.style.backgroundColor = '';
                    this.style.color = '';
                }, 2000);
            } else {
                promoInput.style.borderColor = '#f44336';
                setTimeout(() => {
                    promoInput.style.borderColor = '';
                }, 2000);
            }
        });
    }
    
    // Add item from slider
    const addItems = document.querySelectorAll('.add-item');
    
    addItems.forEach(item => {
        item.addEventListener('click', function() {
            const itemName = this.querySelector('.add-item-name').textContent;
            const itemPrice = this.querySelector('.add-item-price').textContent;
            
            // Show notification
            showNotification(`${itemName} добавлен в корзину!`);
        });
    });
    
    // Sauce cards selection
    const sauceCards = document.querySelectorAll('.sauce-card');
    
    sauceCards.forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('selected');
            if (this.classList.contains('selected')) {
                this.style.border = '2px solid var(--primary-yellow)';
                this.style.backgroundColor = '#fffbeb';
            } else {
                this.style.border = '';
                this.style.backgroundColor = '';
            }
        });
    });
    
    // Slider arrows
    const prevBtn = document.querySelector('.slider-arrow.prev');
    const nextBtn = document.querySelector('.slider-arrow.next');
    const addItemsGrid = document.querySelector('.add-items-grid');
    
    if (prevBtn && nextBtn && addItemsGrid) {
        prevBtn.addEventListener('click', function() {
            addItemsGrid.scrollBy({ left: -170, behavior: 'smooth' });
        });
        
        nextBtn.addEventListener('click', function() {
            addItemsGrid.scrollBy({ left: 170, behavior: 'smooth' });
        });
    }
    
    // Checkout button
    const checkoutBtn = document.querySelector('.btn-checkout');
    
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            const steps = document.querySelectorAll('.step');
            const lines = document.querySelectorAll('.step-line');
            
            // Animate to step 2
            steps[1].classList.add('active');
            lines[0].style.backgroundColor = 'var(--primary-yellow)';
            
            // Show coming soon notification
            showNotification('Оформление заказа - в разработке');
        });
    }
});

// Update cart total
function updateCartTotal() {
    const cartItems = document.querySelectorAll('.cart-item');
    let total = 0;
    
    cartItems.forEach(item => {
        const priceText = item.querySelector('.item-price').textContent;
        const price = parseInt(priceText.replace(/\D/g, ''));
        const qty = parseInt(item.querySelector('.qty-value').textContent);
        total += price * qty;
    });
    
    const totalPriceEl = document.querySelector('.total-price');
    if (totalPriceEl) {
        totalPriceEl.textContent = total.toLocaleString('ru-RU') + ' ₽';
    }
}

// Update cart count in header
function updateCartCount() {
    const cartItems = document.querySelectorAll('.cart-item');
    const cartCountEl = document.querySelector('.cart-count');
    
    if (cartCountEl) {
        cartCountEl.textContent = '| ' + cartItems.length;
    }
    
    // If no items, show empty cart message
    if (cartItems.length === 0) {
        const cartItemsContainer = document.querySelector('.cart-items');
        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Ваша корзина пуста</p>
                    <a href="index.html" class="btn-continue">Перейти к покупкам</a>
                </div>
            `;
        }
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: #4CAF50;
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .cart-item {
        transition: all 0.3s ease;
    }
    
    .empty-cart {
        text-align: center;
        padding: 60px 20px;
    }
    
    .empty-cart i {
        font-size: 64px;
        color: #ddd;
        margin-bottom: 20px;
    }
    
    .empty-cart p {
        font-size: 18px;
        color: var(--gray);
        margin-bottom: 20px;
    }
    
    .btn-continue {
        display: inline-block;
        background-color: var(--primary-yellow);
        color: var(--black);
        padding: 12px 30px;
        border-radius: 25px;
        font-weight: 600;
        transition: background-color 0.3s;
    }
    
    .btn-continue:hover {
        background-color: var(--primary-yellow-dark);
    }
`;
document.head.appendChild(style);
