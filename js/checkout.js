// Checkout Page JavaScript

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let discount = 0;

// DOM Elements
const summaryItems = document.getElementById('summaryItems');
const subtotalEl = document.getElementById('subtotal');
const deliveryCostEl = document.getElementById('deliveryCost');
const discountRow = document.getElementById('discountRow');
const discountAmountEl = document.getElementById('discountAmount');
const finalTotalEl = document.getElementById('finalTotal');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notificationText');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    if (cart.length === 0) {
        // Redirect to home if cart is empty
        window.location.href = 'index.html';
        return;
    }
    
    renderSummary();
    initDeliveryTabs();
    initFormValidation();
});

// Render Order Summary
function renderSummary() {
    if (!summaryItems) return;
    
    summaryItems.innerHTML = cart.map(item => `
        <div class="summary-item">
            <div class="summary-item-info">
                <div class="summary-item-name">${item.name}</div>
                <div class="summary-item-qty">${item.quantity} шт.</div>
            </div>
            <div class="summary-item-price">${(item.price * item.quantity).toLocaleString('ru-RU')} ₽</div>
        </div>
    `).join('');
    
    updateTotals();
}

// Update Totals
function updateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryCost = subtotal >= 1000 ? 0 : 300;
    const finalTotal = subtotal + deliveryCost - discount;
    
    if (subtotalEl) subtotalEl.textContent = `${subtotal.toLocaleString('ru-RU')} ₽`;
    if (deliveryCostEl) {
        deliveryCostEl.textContent = deliveryCost === 0 ? 'Бесплатно' : `${deliveryCost} ₽`;
    }
    if (discountAmountEl) discountAmountEl.textContent = `-${discount.toLocaleString('ru-RU')} ₽`;
    if (finalTotalEl) finalTotalEl.textContent = `${finalTotal.toLocaleString('ru-RU')} ₽`;
}

// Delivery Tabs
function initDeliveryTabs() {
    const tabs = document.querySelectorAll('.delivery-tab');
    const deliveryContent = document.getElementById('deliveryContent');
    const pickupContent = document.getElementById('pickupContent');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            const type = this.dataset.type;
            if (type === 'delivery') {
                if (deliveryContent) deliveryContent.style.display = 'block';
                if (pickupContent) pickupContent.style.display = 'none';
            } else {
                if (deliveryContent) deliveryContent.style.display = 'none';
                if (pickupContent) pickupContent.style.display = 'block';
            }
        });
    });
}

// Apply Promo Code
function applyPromo() {
    const promoInput = document.getElementById('promoCode');
    const code = promoInput ? promoInput.value.trim().toUpperCase() : '';
    
    const promoCodes = {
        'FIBO10': 10,
        'FIBO20': 20,
        'WELCOME': 15,
        'PIZZA': 25
    };
    
    if (promoCodes[code]) {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        discount = Math.round(subtotal * promoCodes[code] / 100);
        
        if (discountRow) discountRow.style.display = 'flex';
        updateTotals();
        showNotification(`Промокод применен! Скидка ${promoCodes[code]}%`);
        
        if (promoInput) {
            promoInput.disabled = true;
            promoInput.style.backgroundColor = '#e8f5e9';
        }
    } else {
        showNotification('Неверный промокод', true);
    }
}

// Form Validation
function initFormValidation() {
    const inputs = document.querySelectorAll('input[required]');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateInput(this);
        });
        
        input.addEventListener('input', function() {
            this.style.borderColor = '';
        });
    });
    
    // Phone mask
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value[0] === '7' || value[0] === '8') {
                    value = value.substring(1);
                }
                let formatted = '+7';
                if (value.length > 0) {
                    formatted += ' (' + value.substring(0, 3);
                }
                if (value.length >= 3) {
                    formatted += ') ' + value.substring(3, 6);
                }
                if (value.length >= 6) {
                    formatted += '-' + value.substring(6, 8);
                }
                if (value.length >= 8) {
                    formatted += '-' + value.substring(8, 10);
                }
                e.target.value = formatted;
            }
        });
    }
}

function validateInput(input) {
    if (!input.value.trim()) {
        input.style.borderColor = '#f44336';
        return false;
    }
    
    if (input.type === 'email' && input.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value)) {
            input.style.borderColor = '#f44336';
            return false;
        }
    }
    
    input.style.borderColor = '#4CAF50';
    return true;
}

// Place Order
function placeOrder() {
    // Validate required fields
    const requiredFields = ['firstName', 'lastName', 'phone'];
    const activeTab = document.querySelector('.delivery-tab.active');
    const isDelivery = activeTab && activeTab.dataset.type === 'delivery';
    
    if (isDelivery) {
        requiredFields.push('address');
    }
    
    let isValid = true;
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && !validateInput(field)) {
            isValid = false;
            field.focus();
        }
    });
    
    if (!isValid) {
        showNotification('Заполните все обязательные поля', true);
        return;
    }
    
    // Collect order data
    const orderData = {
        customer: {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email')?.value || ''
        },
        delivery: {
            type: isDelivery ? 'delivery' : 'pickup',
            address: isDelivery ? document.getElementById('address')?.value : 'Самовывоз',
            apartment: document.getElementById('apartment')?.value || '',
            entrance: document.getElementById('entrance')?.value || '',
            floor: document.getElementById('floor')?.value || '',
            intercom: document.getElementById('intercom')?.value || '',
            time: document.getElementById('deliveryTime')?.value || 'asap'
        },
        payment: document.querySelector('input[name="payment"]:checked')?.value || 'card',
        comment: document.getElementById('comment')?.value || '',
        items: cart,
        totals: {
            subtotal: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
            delivery: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) >= 1000 ? 0 : 300,
            discount: discount,
            total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 
                   (cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) >= 1000 ? 0 : 300) - discount
        }
    };
    
    // Save order to localStorage
    localStorage.setItem('lastOrder', JSON.stringify(orderData));
    
    // Clear cart
    localStorage.removeItem('cart');
    
    // Show success and redirect
    showNotification('Заказ успешно оформлен!');
    
    setTimeout(() => {
        window.location.href = 'success.html';
    }, 1500);
}

// Notification
function showNotification(message, isError = false) {
    if (notification && notificationText) {
        notificationText.textContent = message;
        notification.className = 'notification' + (isError ? ' error' : '');
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
}
