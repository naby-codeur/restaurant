// Reservation Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initReservationForm();
    initDateRestrictions();
    initTimeAvailability();
    initFormValidation();
    initFormAnimations();
});

// Reservation Form Initialization
function initReservationForm() {
    const form = document.getElementById('reservation-form');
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
    const form = document.getElementById('reservation-form');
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
        showSuccessModal(data);
        form.reset();
    }, 2000);
}

// Form Validation
function validateForm() {
    const form = document.getElementById('reservation-form');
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
    
    // Date validation
    if (fieldName === 'date' && value) {
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            isValid = false;
            errorMessage = 'La date ne peut pas être dans le passé';
        }
        
        // Check if date is more than 3 months in advance
        const maxDate = new Date();
        maxDate.setMonth(maxDate.getMonth() + 3);
        
        if (selectedDate > maxDate) {
            isValid = false;
            errorMessage = 'Les réservations ne peuvent pas dépasser 3 mois à l\'avance';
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
    
    // Special requests validation
    if (fieldName === 'specialRequests' && value) {
        if (value.length > 500) {
            isValid = false;
            errorMessage = 'Les demandes spéciales ne peuvent pas dépasser 500 caractères';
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

// Date Restrictions
function initDateRestrictions() {
    const dateInput = document.getElementById('date');
    
    // Set minimum date to today
    const today = new Date();
    const minDate = today.toISOString().split('T')[0];
    dateInput.setAttribute('min', minDate);
    
    // Set maximum date to 3 months from today
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    const maxDateString = maxDate.toISOString().split('T')[0];
    dateInput.setAttribute('max', maxDateString);
    
    // Disable Sundays
    dateInput.addEventListener('change', function() {
        const selectedDate = new Date(this.value);
        const dayOfWeek = selectedDate.getDay();
        
        if (dayOfWeek === 0) { // Sunday
            this.value = '';
            showFieldError(this, 'Le restaurant est fermé le dimanche');
        }
    });
}

// Time Availability
function initTimeAvailability() {
    const dateInput = document.getElementById('date');
    const timeSelect = document.getElementById('time');
    
    dateInput.addEventListener('change', function() {
        updateTimeAvailability(this.value);
    });
    
    // Initial time availability update
    if (dateInput.value) {
        updateTimeAvailability(dateInput.value);
    }
}

function updateTimeAvailability(selectedDate) {
    const timeSelect = document.getElementById('time');
    const options = timeSelect.querySelectorAll('option');
    
    // Reset all options
    options.forEach(option => {
        if (option.value) {
            option.disabled = false;
            option.textContent = option.value;
        }
    });
    
    // Simulate checking availability (in real app, this would be an API call)
    const unavailableTimes = getUnavailableTimes(selectedDate);
    
    unavailableTimes.forEach(time => {
        const option = timeSelect.querySelector(`option[value="${time}"]`);
        if (option) {
            option.disabled = true;
            option.textContent = `${time} - Complet`;
        }
    });
}

function getUnavailableTimes(date) {
    // Simulate some unavailable times based on date
    const unavailableTimes = [];
    
    // Example: Make some times unavailable on weekends
    const selectedDate = new Date(date);
    const dayOfWeek = selectedDate.getDay();
    
    if (dayOfWeek === 5 || dayOfWeek === 6) { // Friday or Saturday
        unavailableTimes.push('19:30', '20:00');
    }
    
    // Example: Make some times unavailable on specific dates
    const dateString = selectedDate.toISOString().split('T')[0];
    if (dateString === '2024-12-25') { // Christmas
        unavailableTimes.push('12:00', '12:30', '13:00', '13:30');
    }
    
    return unavailableTimes;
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

// Success Modal
function showSuccessModal(data) {
    const modal = document.getElementById('success-modal');
    const detailsContainer = document.getElementById('reservation-details');
    
    // Format reservation details
    const details = formatReservationDetails(data);
    detailsContainer.innerHTML = details;
    
    // Show modal
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Store reservation data for printing
    window.currentReservation = data;
}

function formatReservationDetails(data) {
    const date = new Date(data.date);
    const formattedDate = date.toLocaleDateString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    return `
        <h4>Détails de votre réservation</h4>
        <div class="detail-item">
            <span class="detail-label">Nom :</span>
            <span class="detail-value">${data.firstName} ${data.lastName}</span>
        </div>
        <div class="detail-item">
            <span class="detail-label">Email :</span>
            <span class="detail-value">${data.email}</span>
        </div>
        <div class="detail-item">
            <span class="detail-label">Téléphone :</span>
            <span class="detail-value">${data.phone}</span>
        </div>
        <div class="detail-item">
            <span class="detail-label">Date :</span>
            <span class="detail-value">${formattedDate}</span>
        </div>
        <div class="detail-item">
            <span class="detail-label">Heure :</span>
            <span class="detail-value">${data.time}</span>
        </div>
        <div class="detail-item">
            <span class="detail-label">Nombre de personnes :</span>
            <span class="detail-value">${data.guests}</span>
        </div>
        ${data.occasion ? `
        <div class="detail-item">
            <span class="detail-label">Occasion :</span>
            <span class="detail-value">${data.occasion}</span>
        </div>
        ` : ''}
        ${data.specialRequests ? `
        <div class="detail-item">
            <span class="detail-label">Demandes spéciales :</span>
            <span class="detail-value">${data.specialRequests}</span>
        </div>
        ` : ''}
    `;
}

function closeSuccessModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

function printReservation() {
    if (window.currentReservation) {
        const printWindow = window.open('', '_blank');
        const printContent = generatePrintContent(window.currentReservation);
        
        printWindow.document.write(printContent);
        printWindow.document.close();
        printWindow.print();
    }
}

function generatePrintContent(data) {
    const date = new Date(data.date);
    const formattedDate = date.toLocaleDateString('fr-FR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Réservation - Le Gourmet</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .details { margin: 20px 0; }
                .detail-item { margin: 10px 0; }
                .label { font-weight: bold; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>Le Gourmet</h1>
                <h2>Confirmation de réservation</h2>
            </div>
            <div class="details">
                <div class="detail-item">
                    <span class="label">Nom :</span> ${data.firstName} ${data.lastName}
                </div>
                <div class="detail-item">
                    <span class="label">Email :</span> ${data.email}
                </div>
                <div class="detail-item">
                    <span class="label">Téléphone :</span> ${data.phone}
                </div>
                <div class="detail-item">
                    <span class="label">Date :</span> ${formattedDate}
                </div>
                <div class="detail-item">
                    <span class="label">Heure :</span> ${data.time}
                </div>
                <div class="detail-item">
                    <span class="label">Nombre de personnes :</span> ${data.guests}
                </div>
                ${data.occasion ? `
                <div class="detail-item">
                    <span class="label">Occasion :</span> ${data.occasion}
                </div>
                ` : ''}
                ${data.specialRequests ? `
                <div class="detail-item">
                    <span class="label">Demandes spéciales :</span> ${data.specialRequests}
                </div>
                ` : ''}
            </div>
            <p><strong>Merci pour votre réservation !</strong></p>
            <p>Vous recevrez un email de confirmation dans quelques minutes.</p>
        </body>
        </html>
    `;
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

// Real-time Character Counter
function initCharacterCounter() {
    const textarea = document.getElementById('specialRequests');
    if (textarea) {
        const counter = document.createElement('div');
        counter.className = 'character-counter';
        counter.style.textAlign = 'right';
        counter.style.fontSize = '0.8rem';
        counter.style.color = 'var(--gray)';
        counter.style.marginTop = '0.25rem';
        
        textarea.parentNode.appendChild(counter);
        
        textarea.addEventListener('input', function() {
            const remaining = 500 - this.value.length;
            counter.textContent = `${remaining} caractères restants`;
            
            if (remaining < 50) {
                counter.style.color = '#f44336';
            } else {
                counter.style.color = 'var(--gray)';
            }
        });
    }
}

// Auto-format Phone Number
function initPhoneFormatting() {
    const phoneInput = document.getElementById('phone');
    
    phoneInput.addEventListener('input', function() {
        let value = this.value.replace(/\D/g, '');
        
        if (value.length >= 10) {
            value = value.replace(/(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
        }
        
        this.value = value;
    });
}

// Initialize additional features
document.addEventListener('DOMContentLoaded', function() {
    initCharacterCounter();
    initPhoneFormatting();
});

// Global functions for modal
window.closeSuccessModal = closeSuccessModal;
window.printReservation = printReservation;

// Add CSS for additional features
const additionalStyles = `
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
    
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
        }
        40% {
            transform: translateY(-10px);
        }
        60% {
            transform: translateY(-5px);
        }
    }
`;

// Inject additional styles
const additionalStyleSheet = document.createElement('style');
additionalStyleSheet.textContent = additionalStyles;
document.head.appendChild(additionalStyleSheet);

