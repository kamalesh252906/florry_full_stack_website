// Rider Authentication JavaScript

// Switch Between Login and Signup
function switchTab(tab) {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.form-section').forEach(s => s.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tab + '-section').classList.add('active');
}

// Validate Phone Number
function isValidPhone(phone) {
    return /^[6-9]\d{9}$/.test(phone);
}

// Validate Email
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Handle Signup
function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('rider-name').value.trim();
    const phone = document.getElementById('rider-phone').value.trim();
    const email = document.getElementById('rider-email').value.trim();
    const city = document.getElementById('rider-city').value;
    const vehicle = document.getElementById('vehicle-type').value;
    const password = document.getElementById('rider-password').value;
    const confirm = document.getElementById('rider-confirm').value;
    
    // Validation
    if (!name || !phone || !email || !city || !vehicle || !password || !confirm) {
        alert('Please fill all fields');
        return;
    }
    
    if (!isValidPhone(phone)) {
        alert('Please enter a valid 10-digit phone number');
        return;
    }
    
    if (!isValidEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }
    
    if (password !== confirm) {
        alert('Passwords do not match');
        return;
    }
    
    // Save Rider Data
    const riderData = {
        name: name,
        phone: phone,
        email: email,
        city: city,
        vehicle: vehicle,
        registeredDate: new Date().toISOString(),
        kycStatus: 'pending'
    };
    
    localStorage.setItem('currentRider', JSON.stringify(riderData));
    localStorage.setItem('riderLoggedIn', 'true');
    
    console.log('Rider Registered:', riderData);
    
    alert('Account created successfully! Please complete KYC verification.');
    
    // Redirect to KYC page
    window.location.href = 'rider-kyc.html';
}

// Handle Login
function handleLogin(e) {
    e.preventDefault();
    
    const user = document.getElementById('login-user').value.trim();
    const password = document.getElementById('login-password').value;
    
    if (!user || !password) {
        alert('Please enter credentials');
        return;
    }
    
    // Check if rider exists (In production, verify with backend)
    const currentRider = JSON.parse(localStorage.getItem('currentRider'));
    
    if (currentRider && (currentRider.phone === user || currentRider.email === user)) {
        localStorage.setItem('riderLoggedIn', 'true');
        
        // Check KYC status
        if (currentRider.kycStatus === 'pending' || !currentRider.kycStatus) {
            alert('Login successful! Please complete KYC verification.');
            window.location.href = 'rider-kyc.html';
        } else if (currentRider.kycStatus === 'verified') {
            alert('Login successful! Redirecting to dashboard...');
            window.location.href = 'rider-dashboard.html';
        } else {
            alert('Your KYC is under verification. Please wait 24-48 hours.');
        }
    } else {
        alert('Invalid credentials or account not found');
    }
}

// Check if already logged in
document.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = localStorage.getItem('riderLoggedIn');
    const currentRider = JSON.parse(localStorage.getItem('currentRider'));
    
    if (isLoggedIn === 'true' && currentRider) {
        if (currentRider.kycStatus === 'pending' || !currentRider.kycStatus) {
            window.location.href = 'rider-kyc.html';
        } else if (currentRider.kycStatus === 'verified') {
            window.location.href = 'rider-dashboard.html';
        }
    }
});