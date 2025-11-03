// Orders Page JavaScript

// Load User Orders
function loadOrders() {
    const ordersList = document.getElementById('orders-list');
    const noOrders = document.getElementById('no-orders');
    const orders = JSON.parse(localStorage.getItem('florryOrders')) || [];
    
    if (orders.length === 0) {
        ordersList.style.display = 'none';
        noOrders.style.display = 'block';
        return;
    }
    
    noOrders.style.display = 'none';
    ordersList.style.display = 'flex';
    
    ordersList.innerHTML = orders.reverse().map(order => {
        const orderDate = new Date(order.date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
        
        return `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <div class="order-id">Order #${order.orderId}</div>
                        <p style="color: #95a5a6; margin-top: 5px;">Placed on ${orderDate}</p>
                    </div>
                    <span class="order-status status-${order.status}">${order.status.replace('_', ' ').toUpperCase()}</span>
                </div>
                
                <div class="order-items-list">
                    ${order.items.map(item => `
                        <div class="order-item-row">
                            <span>${item.name} x ${item.quantity}</span>
                            <span>₹${item.price * item.quantity}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="order-footer">
                    <div>
                        <strong>Delivery Address:</strong><br>
                        ${order.delivery.name}<br>
                        ${order.delivery.address}, ${order.delivery.city} - ${order.delivery.pincode}<br>
                        📞 ${order.delivery.phone}
                    </div>
                    <div style="text-align: right;">
                        <p style="color: #95a5a6; margin-bottom: 5px;">Payment: ${order.payment === 'cod' ? 'Cash on Delivery' : 'Pay Later'}</p>
                        <div class="order-total-price">₹${order.total}</div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadOrders();
    updateCartCount();
});