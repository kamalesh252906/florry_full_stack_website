// Cart Page JavaScript

// Load Cart Items
function loadCartItems() {
    const cartItemsContainer = document.getElementById('cart-items');
    const emptyCart = document.getElementById('empty-cart');
    const cart = JSON.parse(localStorage.getItem('florryCart')) || [];
    
    if (cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        document.querySelector('.cart-summary').style.display = 'none';
        emptyCart.style.display = 'block';
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-price">₹${item.price}</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span style="font-weight: 600; font-size: 1.1em;">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');
    
    updateCartSummary();
}

// Update Quantity
function updateQuantity(itemId, change) {
    let cart = JSON.parse(localStorage.getItem('florryCart')) || [];
    const item = cart.find(i => i.id === itemId);
    
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== itemId);
        }
        localStorage.setItem('florryCart', JSON.stringify(cart));
        loadCartItems();
        updateCartCount();
    }
}

// Remove from Cart
function removeFromCart(itemId) {
    let cart = JSON.parse(localStorage.getItem('florryCart')) || [];
    cart = cart.filter(item => item.id !== itemId);
    localStorage.setItem('florryCart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
}

// Update Cart Summary
function updateCartSummary() {
    const cart = JSON.parse(localStorage.getItem('florryCart')) || [];
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 50;
    const total = subtotal + delivery;
    
    document.getElementById('subtotal').textContent = `₹${subtotal}`;
    document.getElementById('total').textContent = `₹${total}`;
}

// Proceed to Checkout
function proceedToCheckout() {
    const cart = JSON.parse(localStorage.getItem('florryCart')) || [];
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    window.location.href = 'payment.html';
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
    updateCartCount();
});