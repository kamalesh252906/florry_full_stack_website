// Rider KYC Verification JavaScript

let currentStep = 1;
let kycData = {};

// Check if rider is logged in
document.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = localStorage.getItem('riderLoggedIn');
    if (isLoggedIn !== 'true') {
        alert('Please login first');
        window.location.href = 'rider-login.html';
    }
});

// Logout Function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('riderLoggedIn');
        window.location.href = 'rider-login.html';
    }
}

// Next Step Function
function nextStep(step) {
    // Validate current step
    if (!validateStep(currentStep)) {
        return;
    }
    
    // Save current step data
    saveStepData(currentStep);
    
    // Update UI
    document.getElementById(`section-${currentStep}`).classList.remove('active');
    document.getElementById(`step-${currentStep}`).classList.add('completed');
    document.getElementById(`step-${currentStep}`).classList.remove('active');
    
    currentStep = step;
    
    document.getElementById(`section-${currentStep}`).classList.add('active');
    document.getElementById(`step-${currentStep}`).classList.add('active');
    
    // If last step, show review
    if (step === 4) {
        showReview();
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Previous Step Function
function prevStep(step) {
    document.getElementById(`section-${currentStep}`).classList.remove('active');
    document.getElementById(`step-${currentStep}`).classList.remove('active');
    
    currentStep = step;
    
    document.getElementById(`section-${currentStep}`).classList.add('active');
    document.getElementById(`step-${currentStep}`).classList.add('active');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Validate Step
function validateStep(step) {
    if (step === 1) {
        const dob = document.getElementById('dob').value;
        const address = document.getElementById('address').value.trim();
        const city = document.getElementById('kyc-city').value.trim();
        const pincode = document.getElementById('pincode').value.trim();
        const emergency = document.getElementById('emergency-contact').value.trim();
        
        if (!dob || !address || !city || !pincode || !emergency) {
            alert('Please fill all personal information fields');
            return false;
        }
        
        if (pincode.length !== 6) {
            alert('Please enter a valid 6-digit pincode');
            return false;
        }
        
        if (emergency.length !== 10) {
            alert('Please enter a valid 10-digit emergency contact');
            return false;
        }
        
        return true;
    }
    
    if (step === 2) {
        const aadhaar = document.getElementById('aadhaar').value.trim();
        const pan = document.getElementById('pan').value.trim();
        const aadhaarFront = document.getElementById('aadhaar-front').files[0];
        const aadhaarBack = document.getElementById('aadhaar-back').files[0];
        const panCard = document.getElementById('pan-card').files[0];
        
        if (!aadhaar || !pan || !aadhaarFront || !aadhaarBack || !panCard) {
            alert('Please fill all document fields and upload files');
            return false;
        }
        
        if (aadhaar.length !== 12) {
            alert('Please enter a valid 12-digit Aadhaar number');
            return false;
        }
        
        if (pan.length !== 10) {
            alert('Please enter a valid 10-character PAN number');
            return false;
        }
        
        return true;
    }
    
    if (step === 3) {
        const license = document.getElementById('license-number').value.trim();
        const vehicleReg = document.getElementById('vehicle-reg').value.trim();
        const insurance = document.getElementById('insurance-number').value.trim();
        const licenseFile = document.getElementById('license-file').files[0];
        const rcBook = document.getElementById('rc-book').files[0];
        const insuranceFile = document.getElementById('insurance-file').files[0];
        
        if (!license || !vehicleReg || !insurance || !licenseFile || !rcBook || !insuranceFile) {
            alert('Please fill all vehicle information fields and upload documents');
            return false;
        }
        
        return true;
    }
    
    return true;
}

// Save Step Data
function saveStepData(step) {
    if (step === 1) {
        kycData.personal = {
            dob: document.getElementById('dob').value,
            address: document.getElementById('address').value.trim(),
            city: document.getElementById('kyc-city').value.trim(),
            pincode: document.getElementById('pincode').value.trim(),
            emergencyContact: document.getElementById('emergency-contact').value.trim()
        };
    }
    
    if (step === 2) {
        kycData.documents = {
            aadhaar: document.getElementById('aadhaar').value.trim(),
            pan: document.getElementById('pan').value.trim(),
            aadhaarFront: document.getElementById('aadhaar-front').files[0]?.name,
            aadhaarBack: document.getElementById('aadhaar-back').files[0]?.name,
            panCard: document.getElementById('pan-card').files[0]?.name
        };
    }
    
    if (step === 3) {
        kycData.vehicle = {
            licenseNumber: document.getElementById('license-number').value.trim(),
            vehicleReg: document.getElementById('vehicle-reg').value.trim(),
            insuranceNumber: document.getElementById('insurance-number').value.trim(),
            licenseFile: document.getElementById('license-file').files[0]?.name,
            rcBook: document.getElementById('rc-book').files[0]?.name,
            insuranceFile: document.getElementById('insurance-file').files[0]?.name
        };
    }
}

// Show Review
function showReview() {
    const reviewPersonal = document.getElementById('review-personal');
    const reviewDocuments = document.getElementById('review-documents');
    const reviewVehicle = document.getElementById('review-vehicle');
    
    reviewPersonal.innerHTML = `
        <strong>Date of Birth:</strong> ${kycData.personal.dob}<br>
        <strong>Address:</strong> ${kycData.personal.address}<br>
        <strong>City:</strong> ${kycData.personal.city}, ${kycData.personal.pincode}<br>
        <strong>Emergency Contact:</strong> ${kycData.personal.emergencyContact}
    `;
    
    reviewDocuments.innerHTML = `
        <li>Aadhaar Number: ${kycData.documents.aadhaar}</li>
        <li>PAN Number: ${kycData.documents.pan}</li>
        <li>Aadhaar Front: ${kycData.documents.aadhaarFront}</li>
        <li>Aadhaar Back: ${kycData.documents.aadhaarBack}</li>
        <li>PAN Card: ${kycData.documents.panCard}</li>
    `;
    
    reviewVehicle.innerHTML = `
        <strong>License Number:</strong> ${kycData.vehicle.licenseNumber}<br>
        <strong>Vehicle Registration:</strong> ${kycData.vehicle.vehicleReg}<br>
        <strong>Insurance Number:</strong> ${kycData.vehicle.insuranceNumber}<br>
        <strong>Documents:</strong> License, RC Book, Insurance uploaded
    `;
}

// Preview File Upload
function previewFile(input, previewId) {
    const preview = document.getElementById(previewId);
    if (input.files && input.files[0]) {
        const fileName = input.files[0].name;
        preview.textContent = `✓ ${fileName}`;
        preview.classList.add('uploaded');
    }
}

// Submit KYC
function submitKYC(e) {
    e.preventDefault();
    
    const terms = document.getElementById('terms').checked;
    if (!terms) {
        alert('Please accept terms and conditions');
        return;
    }
    
    // Save complete KYC data
    const currentRider = JSON.parse(localStorage.getItem('currentRider'));
    currentRider.kycData = kycData;
    currentRider.kycStatus = 'under_verification';
    currentRider.kycSubmittedDate = new Date().toISOString();
    
    localStorage.setItem('currentRider', JSON.stringify(currentRider));
    
    console.log('KYC Submitted:', currentRider);
    
    // Show success modal
    document.getElementById('kyc-success-modal').classList.add('active');
}

// Go to Dashboard
function goToDashboard() {
    // In production, redirect to actual dashboard
    alert('Dashboard coming soon! Your KYC is under verification.');
    window.location.href = 'rider-login.html';
}