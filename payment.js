// Payment Page JavaScript

// Load Order Summary
function loadOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('florryCart')) || [];
    const orderSummary = document.getElementById('order-summary');
    
    orderSummary.innerHTML = cart.map(item => `
        <div class="order-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>₹${item.price * item.quantity}</span>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 50;
    const total = subtotal + delivery;
    
    document.getElementById('payment-subtotal').textContent = `₹${subtotal}`;
    document.getElementById('payment-total').textContent = `₹${total}`;
}

// Place Order
function placeOrder() {
    // Validate Address Form
    const name = document.getElementById('delivery-name').value.trim();
    const phone = document.getElementById('delivery-phone').value.trim();
    const address = document.getElementById('delivery-address').value.trim();
    const city = document.getElementById('delivery-city').value.trim();
    const pincode = document.getElementById('delivery-pincode').value.trim();
    
    if (!name || !phone || !address || !city || !pincode) {
        alert('Please fill in all delivery details');
        return;
    }
    
    if (phone.length !== 10) {
        alert('Please enter a valid 10-digit phone number');
        return;
    }
    
    if (pincode.length !== 6) {
        alert('Please enter a valid 6-digit pincode');
        return;
    }
    
    // Get Payment Method
    const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
    const paymentText = paymentMethod === 'cod' ? 'Cash on Delivery' : 'Pay Later';
    
    // Get Cart Data
    const cart = JSON.parse(localStorage.getItem('florryCart')) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const total = subtotal + 50;
    
    // Create Order
    const orderId = 'FLR' + Date.now();
    const order = {
        orderId: orderId,
        items: cart,
        delivery: {
            name: name,
            phone: phone,
            address: address,
            city: city,
            pincode: pincode
        },
        payment: paymentMethod,
        total: total,
        date: new Date().toISOString(),
        status: 'confirmed'
    };
    
    // Save Order
    let orders = JSON.parse(localStorage.getItem('florryOrders')) || [];
    orders.push(order);
    localStorage.setItem('florryOrders', JSON.stringify(orders));
    
    // Clear Cart
    localStorage.removeItem('florryCart');
    
    // Show Success Modal
    document.getElementById('order-id').textContent = orderId;
    document.getElementById('payment-method').textContent = paymentText;
    document.getElementById('success-modal').classList.add('active');
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadOrderSummary();
    updateCartCount();
});