// Contact Page JavaScript

let map;

document.addEventListener('DOMContentLoaded', function() {
    initContactForm();
    initFAQ();
    initFormValidation();
    initFormAnimations();
    initMap();
});

// Contact Form Initialization
function initContactForm() {
    const form = document.getElementById('contact-form');
    const submitBtn = document.querySelector('.submit-btn');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleFormSubmission();
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

// Form Submission Handler
function handleFormSubmission() {
    const form = document.getElementById('contact-form');
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validate all fields
    if (!validateForm()) {
        return;
    }
    
    // Show loading state
    showLoadingState();
    
    // Simulate API call
    setTimeout(() => {
        hideLoadingState();
        showSuccessMessage();
        form.reset();
    }, 2000);
}

// Form Validation
function validateForm() {
    const form = document.getElementById('contact-form');
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Ce champ est requis';
    }
    
    // Email validation
    if (fieldName === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Veuillez entrer un email valide';
        }
    }
    
    // Phone validation
    if (fieldName === 'phone' && value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Veuillez entrer un numéro de téléphone valide';
        }
    }
    
    // Name validation
    if ((fieldName === 'firstName' || fieldName === 'lastName') && value) {
        if (value.length < 2) {
            isValid = false;
            errorMessage = 'Le nom doit contenir au moins 2 caractères';
        }
        
        const nameRegex = /^[a-zA-ZÀ-ÿ\s\-']+$/;
        if (!nameRegex.test(value)) {
            isValid = false;
            errorMessage = 'Le nom ne peut contenir que des lettres';
        }
    }
    
    // Message validation
    if (fieldName === 'message' && value) {
        if (value.length < 10) {
            isValid = false;
            errorMessage = 'Le message doit contenir au moins 10 caractères';
        }
        
        if (value.length > 1000) {
            isValid = false;
            errorMessage = 'Le message ne peut pas dépasser 1000 caractères';
        }
    }
    
    // Update field appearance
    updateFieldAppearance(field, isValid, errorMessage);
    
    return isValid;
}

function updateFieldAppearance(field, isValid, errorMessage) {
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    
    // Remove existing classes
    formGroup.classList.remove('error', 'success');
    
    if (isValid) {
        if (field.value.trim()) {
            formGroup.classList.add('success');
        }
        errorElement.textContent = '';
    } else {
        formGroup.classList.add('error');
        errorElement.textContent = errorMessage;
    }
}

function clearFieldError(field) {
    const formGroup = field.closest('.form-group');
    const errorElement = formGroup.querySelector('.error-message');
    
    formGroup.classList.remove('error');
    errorElement.textContent = '';
}

// FAQ Functionality
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Loading State Management
function showLoadingState() {
    const submitBtn = document.querySelector('.submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'flex';
}

function hideLoadingState() {
    const submitBtn = document.querySelector('.submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    submitBtn.disabled = false;
    btnText.style.display = 'block';
    btnLoading.style.display = 'none';
}

// Success Message
function showSuccessMessage() {
    const notification = document.createElement('div');
    notification.className = 'success-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <div>
                <h4>Message envoyé !</h4>
                <p>Nous vous répondrons dans les plus brefs délais.</p>
            </div>
        </div>
        <button class="notification-close">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Auto hide after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
}

// Google Maps Integration
function initMap() {
    // Default location (Paris, France)
    const defaultLocation = { lat: 48.8566, lng: 2.3522 };
    
    // Create map
    map = new google.maps.Map(document.getElementById('map'), {
        zoom: 15,
        center: defaultLocation,
        styles: [
            {
                featureType: 'poi',
                elementType: 'labels',
                stylers: [{ visibility: 'off' }]
            }
        ]
    });
    
    // Add marker
    const marker = new google.maps.Marker({
        position: defaultLocation,
        map: map,
        title: 'Le Gourmet Restaurant',
        icon: {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="20" cy="20" r="18" fill="#d4af37" stroke="#fff" stroke-width="2"/>
                    <path d="M12 16h16v2H12zm0 4h16v2H12zm0 4h12v2H12z" fill="#fff"/>
                </svg>
            `),
            scaledSize: new google.maps.Size(40, 40)
        }
    });
    
    // Add info window
    const infoWindow = new google.maps.InfoWindow({
        content: `
            <div style="padding: 10px;">
                <h3 style="margin: 0 0 10px 0; color: #d4af37;">Le Gourmet</h3>
                <p style="margin: 0; color: #666;">123 Rue de la Gastronomie<br>75001 Paris, France</p>
                <p style="margin: 10px 0 0 0; color: #666;">+33 1 23 45 67 89</p>
            </div>
        `
    });
    
    marker.addListener('click', function() {
        infoWindow.open(map, marker);
    });
    
    // Add click listener to map
    map.addListener('click', function() {
        infoWindow.close();
    });
}

// Form Animations
function initFormAnimations() {
    const formGroups = document.querySelectorAll('.form-group');
    
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            group.style.transition = 'all 0.6s ease-out';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Character Counter for Message
function initCharacterCounter() {
    const textarea = document.getElementById('contactMessage');
    if (textarea) {
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.style.textAlign = 'right';
        counter.style.fontSize = '0.8rem';
        counter.style.color = 'var(--gray)';
        counter.style.marginTop = '0.25rem';
        
        textarea.parentNode.appendChild(counter);
        
        textarea.addEventListener('input', function() {
            const remaining = 1000 - this.value.length;
            counter.textContent = `${remaining} caractères restants`;
            
            if (remaining < 100) {
                counter.style.color = '#f44336';
            } else {
                counter.style.color = 'var(--gray)';
            }
        });
    }
}

// Auto-format Phone Number
function initPhoneFormatting() {
    const phoneInput = document.getElementById('contactPhone');
    
    phoneInput.addEventListener('input', function() {
        let value = this.value.replace(/\D/g, '');
        
        if (value.length >= 10) {
            value = value.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
        }
        
        this.value = value;
    });
}

// Contact Card Click Handlers
function initContactCardHandlers() {
    const contactCards = document.querySelectorAll('.contact-card');
    
    contactCards.forEach(card => {
        const link = card.querySelector('.contact-link');
        
        if (link) {
            card.addEventListener('click', function(e) {
                if (e.target !== link) {
                    link.click();
                }
            });
        }
    });
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    initCharacterCounter();
    initPhoneFormatting();
    initContactCardHandlers();
});

// Add CSS for additional features
const additionalStyles = `
    .success-notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--white);
        border-radius: 15px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        padding: 1.5rem;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-left: 4px solid #4CAF50;
    }
    
    .success-notification.show {
        transform: translateX(0);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
    
    .notification-content i {
        color: #4CAF50;
        font-size: 2rem;
    }
    
    .notification-content h4 {
        margin: 0 0 0.25rem 0;
        color: var(--dark-color);
        font-size: 1.1rem;
    }
    
    .notification-content p {
        margin: 0;
        color: var(--gray);
        font-size: 0.9rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--gray);
        margin-left: 1rem;
        transition: var(--transition);
    }
    
    .notification-close:hover {
        color: var(--dark-color);
    }
    
    .character-counter {
        transition: color 0.3s ease;
    }
    
    .form-group.success input,
    .form-group.success select,
    .form-group.success textarea {
        border-color: #4CAF50;
        box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.1);
    }
    
    .form-group.success::after {
        content: '✓';
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: #4CAF50;
        font-weight: bold;
        font-size: 1.2rem;
        pointer-events: none;
    }
    
    .form-group.error input,
    .form-group.error select,
    .form-group.error textarea {
        border-color: #e74c3c;
        box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
    }
    
    .form-group.error::after {
        content: '✗';
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        color: #e74c3c;
        font-weight: bold;
        font-size: 1.2rem;
        pointer-events: none;
    }
    
    .submit-btn:disabled {
        opacity: 0.7;
        cursor: not-allowed;
        transform: none !important;
    }
    
    .submit-btn:disabled:hover {
        transform: none !important;
        box-shadow: 0 4px 15px rgba(212, 175, 55, 0.3) !important;
    }
    
    .contact-card {
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .contact-card:hover {
        transform: translateY(-10px) scale(1.02);
    }
    
    .faq-item {
        transition: all 0.3s ease;
    }
    
    .faq-question {
        transition: all 0.3s ease;
    }
    
    .faq-answer {
        transition: all 0.3s ease;
    }
    
    .transport-item {
        transition: all 0.3s ease;
    }
    
    .transport-item:hover {
        transform: translateX(5px);
    }
    
    @media (max-width: 768px) {
        .success-notification {
            margin: 20px;
            max-width: calc(100% - 40px);
        }
        
        .notification-content {
            flex-direction: column;
            text-align: center;
            gap: 0.5rem;
        }
        
        .notification-content i {
            font-size: 1.5rem;
        }
    }
`;

// Inject additional styles
const additionalStyleSheet = document.createElement('style');
additionalStyleSheet.textContent = additionalStyles;
document.head.appendChild(additionalStyleSheet);

