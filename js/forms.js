// Form handling functionality for VanPartStorage website

document.addEventListener('DOMContentLoaded', function() {
    initFormValidation();
    initFormSubmission();
    initCallbackForm();
    initNewsletterForm();
    initReviewForm();
});

// Form validation
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const inputs = form.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            // Real-time validation
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
        
        // Form submission validation
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            inputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });
            
            if (isValid) {
                handleFormSubmission(form);
            }
        });
    });
}

// Validate individual field
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name || field.id;
    let isValid = true;
    let errorMessage = '';
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = `${getFieldLabel(field)} is required.`;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Please enter a valid email address.';
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            isValid = false;
            errorMessage = 'Please enter a valid phone number.';
        }
    }
    
    // Minimum length validation
    if (field.hasAttribute('minlength') && value) {
        const minLength = parseInt(field.getAttribute('minlength'));
        if (value.length < minLength) {
            isValid = false;
            errorMessage = `${getFieldLabel(field)} must be at least ${minLength} characters.`;
        }
    }
    
    // Show/hide error
    if (isValid) {
        clearFieldError(field);
    } else {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

// Show field error
function showFieldError(field, message) {
    clearFieldError(field);
    
    field.classList.add('error');
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.cssText = `
        color: #ef4444;
        font-size: 0.9rem;
    `;
    
    // Try to find the best parent to append the error to
    let parent = field.parentNode;
    if (parent && parent.parentNode && parent.className == "newsletter-input-group focused") {
        parent.parentNode.appendChild(errorDiv);
        errorDiv.style.marginBottom = "0.5rem";
    } else if (parent) {
        parent.appendChild(errorDiv);
        errorDiv.style.margin = "0.5rem 0 0 1rem";
    } else {
        field.insertAdjacentElement('afterend', errorDiv);
    }
}

// Clear field error
function clearFieldError(field) {
    field.classList.remove('error');
    
    // Try to find and remove existing error from various possible locations
    let existingError = null;
    
    // Check parent.parentNode first
    if (!existingError && field.parentNode && field.parentNode.parentNode) {
        existingError = field.parentNode.parentNode.querySelector('.field-error');
    }
    
    // If not found, check parent
    if (!existingError && field.parentNode) {
        existingError = field.parentNode.querySelector('.field-error');
    }
    
    // If still not found, check siblings
    if (!existingError) {
        let sibling = field.nextElementSibling;
        while (sibling) {
            if (sibling.classList.contains('field-error')) {
                existingError = sibling;
                break;
            }
            sibling = sibling.nextElementSibling;
        }
    }
    
    if (existingError) {
        existingError.remove();
    }
}

// Get field label for error messages
function getFieldLabel(field) {
    const label = field.parentNode.querySelector('label');
    if (label) {
        return label.textContent.replace('*', '').trim();
    }
    
    const placeholder = field.getAttribute('placeholder');
    if (placeholder) {
        return placeholder;
    }
    
    return field.name || field.id || 'This field';
}

// Handle form submission
function handleFormSubmission(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Simulate form processing
    setTimeout(() => {
        // Save to localStorage
        saveFormData(form.id || 'contact-form', data);
        
        // Show success message
        showNotification('Thank you! Your message has been sent successfully.', 'success');
        
        // Reset form
        form.reset();
        
        // Reset button
        submitButton.textContent = originalText;
        submitButton.disabled = false;
        
        // Log to console (simulating email sending)
        console.log('Form submitted:', data);
        
        // Track event
        if (window.VanPartStorage) {
            window.VanPartStorage.trackEvent('Form', 'Submit', form.id || 'contact-form');
        }
    }, 1500);
}

// Save form data to localStorage
function saveFormData(formId, data) {
    try {
        const existingData = JSON.parse(localStorage.getItem('formSubmissions') || '{}');
        const timestamp = new Date().toISOString();
        
        if (!existingData[formId]) {
            existingData[formId] = [];
        }
        
        existingData[formId].push({
            ...data,
            timestamp: timestamp
        });
        
        localStorage.setItem('formSubmissions', JSON.stringify(existingData));
    } catch (error) {
        console.error('Error saving form data:', error);
    }
}

// Get form submissions from localStorage
function getFormSubmissions(formId) {
    try {
        const data = JSON.parse(localStorage.getItem('formSubmissions') || '{}');
        return data[formId] || [];
    } catch (error) {
        console.error('Error retrieving form data:', error);
        return [];
    }
}

// Callback form functionality
function initCallbackForm() {
    const callbackButton = document.querySelector('[data-callback]');
    
    if (callbackButton) {
        callbackButton.addEventListener('click', function(e) {
            e.preventDefault();
            showCallbackModal();
        });
    }
}

// Show callback modal
function showCallbackModal() {
    const modal = createModal('Request Callback', `
        <form id="callback-form">
            <div class="form-group">
                <input type="text" name="name" placeholder="Your Name" required>
            </div>
            <div class="form-group">
                <input type="tel" name="phone" placeholder="Phone Number" required>
            </div>
            <div class="form-group">
                <select name="preferred-time" required>
                    <option value="">Preferred Call Time</option>
                    <option value="morning">Morning (8AM-12PM)</option>
                    <option value="afternoon">Afternoon (12PM-5PM)</option>
                    <option value="evening">Evening (5PM-8PM)</option>
                </select>
            </div>
            <div class="form-group">
                <textarea name="message" placeholder="Brief description of your needs" rows="3"></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-full">Request Callback</button>
        </form>
    `);
    
    document.body.appendChild(modal);
    modal.classList.add('show');
}

// Newsletter form functionality
function initNewsletterForm() {
    const newsletterForms = document.querySelectorAll('[data-newsletter]');
    
    newsletterForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = form.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!email) {
                showNewsletterError(form, 'Please enter your email address.');
                return;
            }
            
            if (!emailRegex.test(email)) {
                showNewsletterError(form, 'Please enter a valid email address.');
                return;
            }
            
            // Save to localStorage
            const subscribers = JSON.parse(localStorage.getItem('newsletterSubscribers') || '[]');
            if (!subscribers.includes(email)) {
                subscribers.push(email);
                localStorage.setItem('newsletterSubscribers', JSON.stringify(subscribers));
            }
            
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            form.reset();
        });
    });
}

// Show newsletter error message
function showNewsletterError(form, message) {
    // Remove any existing error
    const existingError = form.querySelector('.newsletter-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Create error message
    const errorDiv = document.createElement('div');
    errorDiv.className = 'newsletter-error';
    errorDiv.innerHTML = `<p class="error-message">${message}</p>`;
    errorDiv.style.cssText = `
        margin-top: 0.75rem;
        text-align: center;
    `;
    
    const errorMessage = errorDiv.querySelector('.error-message');
    errorMessage.style.cssText = `
        color: #dc2626;
        font-size: 0.9rem;
        margin: 0;
        padding: 0.5rem 1rem;
        background-color: #fef2f2;
        border: 1px solid #fecaca;
        border-radius: 6px;
        display: inline-block;
    `;
    
    // Insert after the privacy text
    const privacyText = form.querySelector('.newsletter-privacy');
    if (privacyText) {
        privacyText.parentNode.insertBefore(errorDiv, privacyText.nextSibling);
    } else {
        form.appendChild(errorDiv);
    }
}

// Review form functionality
function initReviewForm() {
    const reviewForms = document.querySelectorAll('[data-review]');
    
    reviewForms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const reviewData = Object.fromEntries(formData);
            
            // Add timestamp
            reviewData.timestamp = new Date().toISOString();
            reviewData.id = Date.now().toString();
            
            // Save to localStorage
            const reviews = JSON.parse(localStorage.getItem('reviews') || '[]');
            reviews.push(reviewData);
            localStorage.setItem('reviews', JSON.stringify(reviews));
            
            showNotification('Thank you for your review!', 'success');
            form.reset();
            
            // Update review display if on reviews page
            if (typeof updateReviewsDisplay === 'function') {
                updateReviewsDisplay();
            }
        });
    });
}

// Create modal
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                ${content}
            </div>
        </div>
    `;
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.modal-close');
    closeBtn.addEventListener('click', function() {
        modal.remove();
    });
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    return modal;
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Hide notification after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Form field focus effects
document.addEventListener('DOMContentLoaded', function() {
    const formFields = document.querySelectorAll('input, select, textarea');
    
    formFields.forEach(field => {
        field.addEventListener('focus', function() {
            this.parentNode.classList.add('focused');
        });
        
        field.addEventListener('blur', function() {
            if (!this.value) {
                this.parentNode.classList.remove('focused');
            }
        });
        
        // Check if field has value on load
        if (field.value) {
            field.parentNode.classList.add('focused');
        }
    });
});

// Auto-resize textareas
document.addEventListener('DOMContentLoaded', function() {
    const textareas = document.querySelectorAll('textarea[data-auto-resize]');
    
    textareas.forEach(textarea => {
        textarea.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    });
});

// Form analytics
function trackFormInteraction(formId, action, fieldName = null) {
    if (window.VanPartStorage) {
        window.VanPartStorage.trackEvent('Form', action, `${formId}${fieldName ? ` - ${fieldName}` : ''}`);
    }
}

// Export functions
window.FormHandler = {
    saveFormData,
    getFormSubmissions,
    showNotification,
    createModal,
    trackFormInteraction
};
