// ==================== ADMIN AUTHENTICATION ====================

// Authorized admin emails (in production, this would be from a database)
const AUTHORIZED_ADMINS = [
    'stewartimmanuel2005@gmail.com'
];

// Simulated OTP Storage (in production, use backend)
let otpStorage = {
    code: '',
    email: '',
    expiresAt: null,
    attempts: 0
};

let currentAdminEmail = '';

// ==================== EMAIL SUBMISSION ====================
function handleEmailSubmit(event) {
    event.preventDefault();
    
    const email = document.getElementById('adminEmail').value.trim();
    const errorMsg = document.getElementById('email-error');
    
    // Clear previous error
    errorMsg.textContent = '';
    errorMsg.style.display = 'none';
    
    // Validate email
    if (!isValidEmail(email)) {
        showEmailError('Please enter a valid email address');
        return;
    }
    
    // Check if email is authorized
    if (!AUTHORIZED_ADMINS.includes(email)) {
        showEmailError('This email is not authorized for admin access. Please contact support.');
        return;
    }
    
    // Generate and send OTP
    generateAndSendOTP(email);
}

function showEmailError(message) {
    const errorMsg = document.getElementById('email-error');
    errorMsg.textContent = message;
    errorMsg.style.display = 'block';
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function generateAndSendOTP(email) {
    // Generate 6-digit OTP
    const otp = String(Math.floor(Math.random() * 1000000)).padStart(6, '0');
    
    // Store OTP (expires in 10 minutes)
    otpStorage = {
        code: otp,
        email: email,
        expiresAt: Date.now() + (10 * 60 * 1000),
        attempts: 0
    };
    
    currentAdminEmail = email;
    
    // In production, this would send actual email via backend
    console.log(`%cOTP for ${email}: ${otp}`, 'color: red; font-size: 16px; font-weight: bold;');
    
    // Show notification to user
    showOTPNotification(email, otp);
    
    // Switch to OTP verification step
    switchToOTPStep(email);
}

function showOTPNotification(email, otp) {
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.className = 'notification otp-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <h4>Demo Mode: OTP Generated</h4>
            <p>Email: ${email}</p>
            <p style="color: #ef4444; font-weight: bold; font-size: 1.2rem;">OTP: ${otp}</p>
            <small>In production, this OTP would be sent to your email</small>
        </div>
    `;
    document.body.appendChild(notification);
    
    // Auto-remove after 10 seconds
    setTimeout(() => notification.remove(), 10000);
}

function switchToOTPStep(email) {
    // Hide email step
    document.getElementById('step1-email').classList.remove('active');
    document.getElementById('step1-email').style.display = 'none';
    
    // Show OTP step
    document.getElementById('step2-otp').classList.add('active');
    document.getElementById('step2-otp').style.display = 'block';
    
    // Display email
    document.getElementById('displayEmail').textContent = email;
    
    // Start timer
    startOTPTimer();
    startResendTimer();
}

function startOTPTimer() {
    const timerElement = document.getElementById('timer');
    let timeLeft = 120; // 2 minutes
    
    const timer = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerElement.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            document.getElementById('otpForm').innerHTML = '<p class="error-message">OTP has expired. Please request a new one.</p>';
            document.getElementById('step1-email').style.display = 'block';
            document.getElementById('step1-email').classList.add('active');
            document.getElementById('step2-otp').style.display = 'none';
            document.getElementById('step2-otp').classList.remove('active');
        }
    }, 1000);
}

function startResendTimer() {
    const resendBtn = document.getElementById('resendBtn');
    const resendTimer = document.getElementById('resendTimer');
    let timeLeft = 30;
    
    const timer = setInterval(() => {
        timeLeft--;
        resendTimer.textContent = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            resendBtn.disabled = false;
        }
    }, 1000);
}

// ==================== OTP SUBMISSION ====================
function handleOTPSubmit(event) {
    event.preventDefault();
    
    const otpCode = document.getElementById('otpCode').value.trim();
    const errorMsg = document.getElementById('otp-error');
    
    // Clear previous error
    errorMsg.textContent = '';
    errorMsg.style.display = 'none';
    
    // Validate OTP format
    if (!/^\d{6}$/.test(otpCode)) {
        showOTPError('Please enter a valid 6-digit OTP');
        return;
    }
    
    // Check if OTP has expired
    if (Date.now() > otpStorage.expiresAt) {
        showOTPError('OTP has expired. Please request a new one.');
        document.getElementById('step2-otp').style.display = 'none';
        document.getElementById('step1-email').style.display = 'block';
        return;
    }
    
    // Check OTP attempts
    otpStorage.attempts++;
    if (otpStorage.attempts > 5) {
        showOTPError('Too many failed attempts. Please request a new OTP.');
        return;
    }
    
    // Verify OTP
    if (otpCode === otpStorage.code) {
        // Success!
        loginSuccess();
    } else {
        showOTPError(`Invalid OTP. ${5 - otpStorage.attempts} attempts remaining.`);
    }
}

function showOTPError(message) {
    const errorMsg = document.getElementById('otp-error');
    errorMsg.textContent = message;
    errorMsg.style.display = 'block';
}

function goBackToEmail(event) {
    event.preventDefault();
    document.getElementById('step2-otp').style.display = 'none';
    document.getElementById('step1-email').style.display = 'block';
    document.getElementById('adminEmail').value = '';
}

function resendOTP() {
    const email = currentAdminEmail;
    generateAndSendOTP(email);
}

// ==================== LOGIN SUCCESS ====================
function loginSuccess() {
    // Hide OTP form
    document.getElementById('step2-otp').style.display = 'none';
    
    // Show success message
    document.getElementById('step3-success').style.display = 'block';
    
    // Store admin session
    localStorage.setItem('adminEmail', currentAdminEmail);
    localStorage.setItem('loginTime', new Date().toISOString());
    localStorage.setItem('adminLoggedIn', 'true');
    
    // Redirect to dashboard
    setTimeout(() => {
        window.location.href = 'admin-dashboard.html';
    }, 2000);
}

// ==================== SESSION MANAGEMENT ====================
function checkAdminSession() {
    const isLoggedIn = localStorage.getItem('adminLoggedIn');
    
    if (!isLoggedIn) {
        // Redirect to login if not authenticated
        window.location.href = 'admin-login.html';
        return false;
    }
    
    return true;
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminLoggedIn');
        localStorage.removeItem('adminEmail');
        localStorage.removeItem('loginTime');
        window.location.href = 'user-type.html';
    }
}

// ==================== FORM VALIDATION ====================
document.addEventListener('DOMContentLoaded', function() {
    // OTP input - only allow numbers
    const otpInput = document.getElementById('otpCode');
    if (otpInput) {
        otpInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/[^0-9]/g, '');
        });
    }
});
