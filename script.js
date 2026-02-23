// ==================== FORM VALIDATION & SIGNUP HANDLER ====================
function handleSignup(event) {
    event.preventDefault();
    
    // Get form values
    const fullname = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const company = document.getElementById('company').value.trim();
    const industry = document.getElementById('industry').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    const terms = document.getElementById('terms').checked;

    // Reset all error messages
    clearErrors();

    // Validate
    let isValid = true;
    
    if (fullname.length < 3) {
        showError('fullname', 'Name must be at least 3 characters');
        isValid = false;
    }

    if (!isValidEmail(email)) {
        showError('email', 'Please enter a valid email');
        isValid = false;
    }

    if (!isValidPhone(phone)) {
        showError('phone', 'Please enter a valid phone number');
        isValid = false;
    }

    if (company.length < 2) {
        showError('company', 'Company name must be at least 2 characters');
        isValid = false;
    }

    if (!industry) {
        showError('industry', 'Please select an industry');
        isValid = false;
    }

    if (password.length < 8) {
        showError('password', 'Password must be at least 8 characters');
        isValid = false;
    }

    if (!isValidPassword(password)) {
        showError('password', 'Password must include uppercase, lowercase, number and special character');
        isValid = false;
    }

    if (password !== confirmPassword) {
        showError('confirm-password', 'Passwords do not match');
        isValid = false;
    }

    if (!terms) {
        showError('terms', 'You must accept the terms');
        isValid = false;
    }

    if (isValid) {
        // Save client data to localStorage for admin access
        const clientData = {
            fullname,
            email,
            phone,
            company,
            industry,
            signupDate: new Date().toLocaleString(),
            estimatedCost: localStorage.getItem('lastEstimatedCost') || 'Not calculated',
            status: 'new'
        };
        
        // Store in array
        let allClients = JSON.parse(localStorage.getItem('signupClients')) || [];
        allClients.push(clientData);
        localStorage.setItem('signupClients', JSON.stringify(allClients));
        
        // Set client session
        localStorage.setItem('clientLoggedIn', 'true');
        localStorage.setItem('clientName', fullname);
        localStorage.setItem('clientEmail', email);
        
        // Hide form and show success message
        document.getElementById('signupForm').style.display = 'none';
        document.getElementById('successMessage').style.display = 'block';
        
        // Log for debugging
        console.log('Client registered:', clientData);
    }
}

function showError(fieldId, message) {
    document.getElementById(fieldId + '-error').textContent = message;
    document.getElementById(fieldId + '-error').style.display = 'block';
}

function clearErrors() {
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(error => {
        error.textContent = '';
        error.style.display = 'none';
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    // Remove common phone formatting characters
    const cleanPhone = phone.replace(/[\s\-\(\)+]/g, '');
    return cleanPhone.length >= 10 && /^\d+$/.test(cleanPhone);
}

function isValidPassword(password) {
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    
    return hasUppercase && hasLowercase && hasNumber && hasSpecialChar;
}

// ==================== PASSWORD STRENGTH INDICATOR ====================
const passwordInput = document.getElementById('password');

if (passwordInput) {
    passwordInput.addEventListener('input', function() {
        const password = this.value;
        const strengthBar = document.getElementById('strengthBar');
        const strength = calculatePasswordStrength(password);
        
        strengthBar.className = 'strength-bar ' + strength.level;
    });
}

function calculatePasswordStrength(password) {
    let strength = { level: 'weak', score: 0 };
    
    if (password.length >= 8) strength.score += 20;
    if (password.length >= 12) strength.score += 20;
    if (/[a-z]/.test(password)) strength.score += 20;
    if (/[A-Z]/.test(password)) strength.score += 20;
    if (/[0-9]/.test(password)) strength.score += 10;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength.score += 10;
    
    if (strength.score >= 70) strength.level = 'strong';
    else if (strength.score >= 40) strength.level = 'medium';
    
    return strength;
}

// ==================== COST ESTIMATOR LOGIC ====================
const costData = {
    robots: { min: 50000, max: 500000, label: 'Robotic Systems' },
    conveyor: { min: 30000, max: 200000, label: 'Conveyor Systems' },
    control: { min: 20000, max: 150000, label: 'Control Systems' },
    quality: { min: 40000, max: 300000, label: 'Quality Control' },
    software: { min: 15000, max: 100000, label: 'Software Solutions' },
    infrastructure: { min: 25000, max: 150000, label: 'Infrastructure' }
};

const industryMultipliers = {
    automotive: 1.3,
    electronics: 1.2,
    food: 1.0,
    pharmaceutical: 1.5,
    textile: 0.9,
    metal: 1.1,
    chemical: 1.4,
    packaging: 1.0,
    other: 1.0
};

const companySizeMultipliers = {
    small: 0.7,
    medium: 1.0,
    large: 1.3
};

function updateBudgetDisplay() {
    const budgetInput = document.getElementById('budget');
    if (budgetInput) {
        const budgetAmount = parseInt(budgetInput.value);
        document.getElementById('budgetAmount').textContent = formatCurrency(budgetAmount);
    }
}

function updateRecommendations() {
    const industry = document.getElementById('industry').value;
    const companySize = document.getElementById('companySize').value;
    
    // Update component ranges based on selections
    if (industry && companySize) {
        const industryMult = industryMultipliers[industry] || 1.0;
        const sizeMult = companySizeMultipliers[companySize] || 1.0;
        
        // Update visible cost ranges for components
        updateComponentCosts(industryMult, sizeMult);
    }
}

function updateComponentCosts(industryMult, sizeMult) {
    for (const [key, data] of Object.entries(costData)) {
        const checkbox = document.getElementById(key);
        if (checkbox) {
            const avgCost = (data.min + data.max) / 2 * industryMult * sizeMult;
            const costSpan = document.getElementById(key + '-cost');
            if (costSpan) {
                costSpan.textContent = '~' + formatCurrency(Math.round(avgCost));
            }
        }
    }
}

function calculateCost() {
    const industry = document.getElementById('industry').value;
    const companySize = document.getElementById('companySize').value;
    const laborCost = parseFloat(document.getElementById('laborCost').value) || 0;
    const budget = parseInt(document.getElementById('budget').value);
    
    if (!industry || !companySize) {
        return;
    }
    
    // Get selected components
    const selectedComponents = [];
    const checkboxes = document.querySelectorAll('input[name="components"]:checked');
    checkboxes.forEach(checkbox => {
        selectedComponents.push(checkbox.value);
    });
    
    if (selectedComponents.length === 0) {
        document.getElementById('resultsPanel').style.display = 'none';
        document.getElementById('resultsPlaceholder').style.display = 'block';
        return;
    }
    
    // Get multipliers
    const industryMult = industryMultipliers[industry] || 1.0;
    const sizeMult = companySizeMultipliers[companySize] || 1.0;
    
    // Calculate equipment cost
    let equipmentCost = 0;
    selectedComponents.forEach(component => {
        const componentData = costData[component];
        const avgCost = (componentData.min + componentData.max) / 2;
        equipmentCost += avgCost * industryMult * sizeMult;
    });
    
    // Installation cost is 20-30% of equipment cost
    const installationPercent = 0.25;
    const installationCost = equipmentCost * installationPercent;
    
    // Total cost
    const totalCost = equipmentCost + installationCost;
    
    // Calculate ROI and savings
    const annualSavings = laborCost * 0.4; // Assume 40% labor savings
    const paybackMonths = laborCost > 0 ? (totalCost / (annualSavings / 12)) : 0;
    const roiYear1 = laborCost > 0 ? ((annualSavings - (totalCost / 15)) / totalCost * 100) : 0; // Assume 15-year lifespan
    const roi3Year = laborCost > 0 ? ((annualSavings * 3 - totalCost) / totalCost * 100) : 0;
    
    // Update display
    document.getElementById('equipmentCost').textContent = formatCurrency(Math.round(equipmentCost));
    document.getElementById('installationCost').textContent = formatCurrency(Math.round(installationCost)) + ' (25% of equipment)';
    document.getElementById('totalCost').textContent = formatCurrency(Math.round(totalCost));
    
    // Store estimated cost for client signup
    localStorage.setItem('lastEstimatedCost', formatCurrency(Math.round(totalCost)));
    
    // Budget comparison
    const budgetStatus = document.getElementById('budgetStatus');
    if (totalCost <= budget) {
        budgetStatus.textContent = '✓ Within Budget!';
        budgetStatus.className = 'status-message within-budget';
    } else {
        budgetStatus.textContent = '✗ Exceeds Budget by ' + formatCurrency(totalCost - budget);
        budgetStatus.className = 'status-message over-budget';
    }
    
    document.getElementById('budgetEstimate').textContent = formatCurrency(Math.round(totalCost));
    document.getElementById('budgetLimit').textContent = formatCurrency(budget);
    
    // ROI calculations
    document.getElementById('annualSavings').textContent = formatCurrency(Math.round(annualSavings));
    document.getElementById('paybackPeriod').textContent = paybackMonths > 0 ? Math.round(paybackMonths) + ' months' : 'N/A';
    document.getElementById('roiYear1').textContent = roiYear1.toFixed(1) + '%';
    document.getElementById('roi3Year').textContent = roi3Year.toFixed(1) + '%';
    
    // Generate recommendations
    generateRecommendations(selectedComponents, companySize, totalCost, budget);
    
    // Show results
    document.getElementById('resultsPanel').style.display = 'block';
    document.getElementById('resultsPlaceholder').style.display = 'none';
}

function generateRecommendations(selectedComponents, companySize, totalCost, budget) {
    const recommendations = [];
    
    if (selectedComponents.length < 4) {
        recommendations.push('Consider adding quality control systems for better product consistency');
    }
    
    if (!selectedComponents.includes('software')) {
        recommendations.push('Implement MES/ERP software for better monitoring and control');
    }
    
    if (selectedComponents.includes('robots') && !selectedComponents.includes('control')) {
        recommendations.push('Add advanced control systems for optimal robot performance');
    }
    
    if (totalCost > budget * 0.8) {
        recommendations.push('Consider phased implementation to spread costs over time');
    }
    
    if (companySize === 'small' && selectedComponents.length > 3) {
        recommendations.push('Plan adequate staff training for complex automation systems');
    }
    
    if (recommendations.length === 0) {
        recommendations.push('Excellent selection of components for your industry type');
        recommendations.push('Plan implementation timeline with your technical team');
        recommendations.push('Schedule post-installation training sessions');
    }
    
    const recommendationsList = document.getElementById('recommendationsList');
    recommendationsList.innerHTML = '';
    recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        recommendationsList.appendChild(li);
    });
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

function downloadEstimate() {
    const equipment = document.getElementById('equipmentCost').textContent;
    const installation = document.getElementById('installationCost').textContent;
    const total = document.getElementById('totalCost').textContent;
    const savings = document.getElementById('annualSavings').textContent;
    const payback = document.getElementById('paybackPeriod').textContent;
    const roi1 = document.getElementById('roiYear1').textContent;
    const roi3 = document.getElementById('roi3Year').textContent;
    
    const company = document.getElementById('company')?.value || 'Your Company';
    const industry = document.getElementById('industry')?.value || 'Manufacturing';
    
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "AutoSetup - Automation Cost Estimation Report\n\n";
    csvContent += "Company: " + company + "\n";
    csvContent += "Industry: " + industry + "\n";
    csvContent += "Generated: " + new Date().toLocaleDateString() + "\n\n";
    
    csvContent += "COST BREAKDOWN\n";
    csvContent += "Equipment Cost," + equipment + "\n";
    csvContent += "Installation Cost," + installation + "\n";
    csvContent += "Total Initial Investment," + total + "\n\n";
    
    csvContent += "FINANCIAL PROJECTIONS\n";
    csvContent += "Annual Labor Savings," + savings + "\n";
    csvContent += "Payback Period," + payback + "\n";
    csvContent += "Year 1 ROI," + roi1 + "\n";
    csvContent += "3-Year ROI," + roi3 + "\n";
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "automation_estimate.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// ==================== PAGE INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize form validations on signup page
    const fullnameInput = document.getElementById('fullname');
    if (fullnameInput) {
        fullnameInput.addEventListener('blur', function() {
            if (this.value.length < 3) {
                showError('fullname', 'Name must be at least 3 characters');
            } else {
                document.getElementById('fullname-error').style.display = 'none';
            }
        });
    }
    
    const emailInput = document.getElementById('email');
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (!isValidEmail(this.value)) {
                showError('email', 'Please enter a valid email');
            } else {
                document.getElementById('email-error').style.display = 'none';
            }
        });
    }
    
    // Initialize estimator page
    if (document.getElementById('estimatorForm')) {
        updateBudgetDisplay();
    }
    
    // Initialize carousel
    initializeCarousel();
});

// ==================== IMAGE CAROUSEL ====================
let currentImageIndex = 0;
let carouselInterval;
const carouselImages = [
    { title: 'AGV System 1', description: 'Advanced Guided Vehicle with autonomous navigation and intelligent routing capabilities.' },
    { title: 'AGV System 2', description: 'Highly efficient transport system with real-time payload tracking and smart scheduling.' },
    { title: 'AGV System 3', description: 'Professional-grade autonomous vehicle with multi-path optimization and obstacle detection.' },
    { title: 'AGV System 4', description: 'Industrial-strength AGV featuring adaptive speed control and intelligent work area management.' },
    { title: 'AGV System 5', description: 'Smart automation system with predictive maintenance and integrated safety protocols.' },
    { title: 'AGV System 6', description: 'Next-generation smart AGV with AI-powered decision making and autonomous operation.' },
    { title: 'AGV System 7', description: 'Advanced logistics vehicle with cloud connectivity and real-time monitoring capabilities.' }
];

function initializeCarousel() {
    const carouselContainer = document.querySelector('.carousel-content');
    if (!carouselContainer) return;
    
    // Start autoplay
    startCarouselAutoplay();
}

function showImage(index) {
    const images = document.querySelectorAll('.carousel-image');
    const indicators = document.querySelectorAll('.indicator');
    
    if (!images.length) return;
    
    // Wrap around if index is out of bounds
    if (index >= images.length) {
        currentImageIndex = 0;
    } else if (index < 0) {
        currentImageIndex = images.length - 1;
    } else {
        currentImageIndex = index;
    }
    
    // Remove active class from all images and indicators
    images.forEach(img => img.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));
    
    // Add active class to current image and indicator
    images[currentImageIndex].classList.add('active');
    indicators[currentImageIndex].classList.add('active');
    
    // Update carousel info
    const imageInfo = carouselImages[currentImageIndex];
    document.getElementById('carousel-title').textContent = imageInfo.title;
    document.getElementById('carousel-description').textContent = imageInfo.description;
    
    // Restart autoplay timer
    restartCarouselAutoplay();
}

function nextImage() {
    showImage(currentImageIndex + 1);
}

function previousImage() {
    showImage(currentImageIndex - 1);
}

function goToImage(index) {
    showImage(index);
}

function startCarouselAutoplay() {
    carouselInterval = setInterval(() => {
        nextImage();
    }, 3000); // Change image every 3 seconds
}

function restartCarouselAutoplay() {
    // Clear existing interval
    if (carouselInterval) {
        clearInterval(carouselInterval);
    }
    // Start new interval
    startCarouselAutoplay();
}
