// Contact form management
class ContactManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupContactForm();
    }

    setupContactForm() {
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleContactSubmit(e));
        }
    }

    async handleContactSubmit(event) {
        event.preventDefault();

        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const subject = document.getElementById('contact-subject').value;
        const message = document.getElementById('contact-message').value;

        const submitBtn = document.getElementById('submit-btn');
        const successDiv = document.getElementById('form-success');
        const errorDiv = document.getElementById('form-error');

        // Basic validation
        if (!name.trim() || !email.trim() || !subject || !message.trim()) {
            this.showError(errorDiv, 'Please fill in all required fields');
            return;
        }

        // Email validation
        if (!this.isValidEmail(email)) {
            this.showError(errorDiv, 'Please enter a valid email address');
            return;
        }

        // Show loading state
        this.setButtonLoading(submitBtn, true);
        this.hideMessages([successDiv, errorDiv]);

        try {
            // Submit to Firestore
            await window.mockFirebase.firestore.collection('contact_messages').add({
                name: name.trim(),
                email: email.trim(),
                subject: subject,
                message: message.trim(),
                timestamp: new Date().toISOString(),
                status: 'new'
            });

            // Show success message
            this.showSuccess(successDiv);
            
            // Reset form
            document.getElementById('contact-form').reset();

        } catch (error) {
            console.error('Error submitting contact form:', error);
            this.showError(errorDiv, 'Sorry, there was an error sending your message. Please try again.');
        } finally {
            this.setButtonLoading(submitBtn, false);
        }
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    setButtonLoading(button, loading) {
        if (!button) return;
        
        const btnText = button.querySelector('.btn-text');
        const btnLoading = button.querySelector('.btn-loading');
        
        if (loading) {
            if (btnText) btnText.style.display = 'none';
            if (btnLoading) btnLoading.style.display = 'flex';
            button.disabled = true;
        } else {
            if (btnText) btnText.style.display = 'inline';
            if (btnLoading) btnLoading.style.display = 'none';
            button.disabled = false;
        }
    }

    showSuccess(successDiv) {
        if (successDiv) {
            successDiv.style.display = 'block';
            successDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    showError(errorDiv, message) {
        if (errorDiv) {
            const errorMessage = errorDiv.querySelector('p');
            if (errorMessage) {
                errorMessage.textContent = message;
            }
            errorDiv.style.display = 'block';
            errorDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }

    hideMessages(elements) {
        elements.forEach(element => {
            if (element) {
                element.style.display = 'none';
            }
        });
    }
}

// Initialize contact manager when page loads
document.addEventListener('DOMContentLoaded', () => {
    new ContactManager();
});