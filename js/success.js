// Success Page JavaScript

// Load order from localStorage
const order = JSON.parse(localStorage.getItem('lastOrder'));

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    if (!order) {
        // Redirect to home if no order
        window.location.href = 'index.html';
        return;
    }
    
    renderOrderDetails();
});

// Render Order Details
function renderOrderDetails() {
    const orderDetails = document.getElementById('orderDetails');
    if (!orderDetails) return;
    
    const orderNumber = generateOrderNumber();
    
    orderDetails.innerHTML = `
        <div class="order-number">
            <div class="order-number-label">Номер заказа</div>
            <div class="order-number-value">${orderNumber}</div>
        </div>
        
        <div class="order-info-grid">
            <div class="order-info-item">
                <span class="order-info-label">Получатель</span>
                <span class="order-info-value">${order.customer.firstName} ${order.customer.lastName}</span>
            </div>
            <div class="order-info-item">
                <span class="order-info-label">Телефон</span>
                <span class="order-info-value">${order.customer.phone}</span>
            </div>
            <div class="order-info-item">
                <span class="order-info-label">Тип доставки</span>
                <span class="order-info-value">${order.delivery.type === 'delivery' ? 'Доставка' : 'Самовывоз'}</span>
            </div>
            <div class="order-info-item">
                <span class="order-info-label">Адрес</span>
                <span class="order-info-value">${order.delivery.address}</span>
            </div>
            <div class="order-info-item">
                <span class="order-info-label">Время</span>
                <span class="order-info-value">${formatDeliveryTime(order.delivery.time)}</span>
            </div>
            <div class="order-info-item">
                <span class="order-info-label">Оплата</span>
                <span class="order-info-value">${formatPaymentMethod(order.payment)}</span>
            </div>
        </div>
        
        <div class="order-items">
            ${order.items.map(item => `
                <div class="order-item">
                    <div>
                        <div class="order-item-name">${item.name}</div>
                        <div class="order-item-qty">${item.quantity} шт. × ${item.price} ₽</div>
                    </div>
                    <div class="order-item-price">${(item.price * item.quantity).toLocaleString('ru-RU')} ₽</div>
                </div>
            `).join('')}
        </div>
        
        <div class="order-total">
            <span>Итого к оплате</span>
            <span>${order.totals.total.toLocaleString('ru-RU')} ₽</span>
        </div>
    `;
    
    // Save order number
    localStorage.setItem('lastOrderNumber', orderNumber);
}

// Generate Order Number
function generateOrderNumber() {
    const date = new Date();
    const year = date.getFullYear().toString().slice(-2);
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 9000) + 1000;
    return `${year}${month}${day}-${random}`;
}

// Format Delivery Time
function formatDeliveryTime(time) {
    if (time === 'asap') {
        return 'Как можно скорее';
    }
    return `${time} - ${parseInt(time) + 1}:00`;
}

// Format Payment Method
function formatPaymentMethod(method) {
    const methods = {
        'card': 'Картой онлайн',
        'cash': 'Наличными курьеру',
        'terminal': 'Картой курьеру'
    };
    return methods[method] || method;
}

// Share Order
function shareOrder() {
    const orderNumber = localStorage.getItem('lastOrderNumber');
    const shareText = `Я только что сделал заказ в Fibo Pasta Bar! Номер заказа: ${orderNumber}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'Fibo Pasta Bar - Заказ',
            text: shareText,
            url: window.location.origin
        }).catch(err => console.log('Share cancelled'));
    } else {
        // Copy to clipboard
        navigator.clipboard.writeText(shareText).then(() => {
            showNotification('Скопировано в буфер обмена!');
        }).catch(() => {
            showNotification('Не удалось скопировать');
        });
    }
}

// Notification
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
        z-index: 4000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations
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
`;
document.head.appendChild(style);
