// Authentication module
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.authListeners = [];
        this.init();
    }

    init() {
        // Initialize auth state
        this.checkAuthState();
        this.setupAuthUI();
        this.setupAuthForms();
    }

    checkAuthState() {
        // Simulate checking auth state
        window.mockFirebase.auth.onAuthStateChanged((user) => {
            this.currentUser = user;
            if (user) {
                localStorage.setItem('mockUser', JSON.stringify(user));
            } else {
                localStorage.removeItem('mockUser');
            }
            this.updateUI(user);
            this.notifyAuthListeners(user);
        });
    }

    onAuthStateChanged(callback) {
        this.authListeners.push(callback);
        // Call immediately with current state
        callback(this.currentUser);
    }

    notifyAuthListeners(user) {
        this.authListeners.forEach(callback => callback(user));
    }

    updateUI(user) {
        const loginBtn = document.getElementById('login-btn');
        const registerBtn = document.getElementById('register-btn');
        const logoutBtn = document.getElementById('logout-btn');

        if (user) {
            // User is signed in
            if (loginBtn) loginBtn.style.display = 'none';
            if (registerBtn) registerBtn.style.display = 'none';
            if (logoutBtn) {
                logoutBtn.style.display = 'inline-flex';
                logoutBtn.textContent = `Logout (${user.displayName || user.email})`;
            }
        } else {
            // User is signed out
            if (loginBtn) loginBtn.style.display = 'inline-flex';
            if (registerBtn) registerBtn.style.display = 'inline-flex';
            if (logoutBtn) logoutBtn.style.display = 'none';
        }
    }

    setupAuthUI() {
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.logout());
        }
    }

    setupAuthForms() {
        // Setup login form
        const loginForm = document.getElementById('login-form');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Setup register form
        const registerForm = document.getElementById('register-form');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Setup forgot password form
        const forgotPasswordForm = document.getElementById('forgot-password-form');
        if (forgotPasswordForm) {
            forgotPasswordForm.addEventListener('submit', (e) => this.handleForgotPassword(e));
        }
    }

    async handleLogin(event) {
        event.preventDefault();
        
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        const submitBtn = document.getElementById('login-btn');
        const errorDiv = document.getElementById('login-error');
        const errorMessage = document.getElementById('error-message');

        // Show loading state
        this.setButtonLoading(submitBtn, true);
        this.hideError(errorDiv);

        try {
            const result = await window.mockFirebase.auth.signInWithEmailAndPassword(email, password);
            
            // Success - create user profile if doesn't exist
            await this.createUserProfile(result.user, result.user.displayName || email.split('@')[0]);
            
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
            
        } catch (error) {
            console.error('Login error:', error);
            this.showError(errorDiv, errorMessage, error.message);
        } finally {
            this.setButtonLoading(submitBtn, false);
        }
    }

    async handleRegister(event) {
        event.preventDefault();
        
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        const acceptTerms = document.getElementById('accept-terms').checked;
        
        const submitBtn = document.getElementById('register-btn');
        const errorDiv = document.getElementById('register-error');
        const successDiv = document.getElementById('register-success');
        const errorMessage = document.getElementById('error-message');

        // Validate form
        if (password !== confirmPassword) {
            this.showError(errorDiv, errorMessage, 'Passwords do not match');
            return;
        }

        if (!acceptTerms) {
            this.showError(errorDiv, errorMessage, 'Please accept the terms and conditions');
            return;
        }

        // Show loading state
        this.setButtonLoading(submitBtn, true);
        this.hideError(errorDiv);
        this.hideError(successDiv);

        try {
            const result = await window.mockFirebase.auth.createUserWithEmailAndPassword(email, password);
            
            // Create user profile
            await this.createUserProfile(result.user, name);
            
            // Show success message
            successDiv.style.display = 'block';
            
            // Redirect after delay
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
            
        } catch (error) {
            console.error('Registration error:', error);
            this.showError(errorDiv, errorMessage, error.message);
        } finally {
            this.setButtonLoading(submitBtn, false);
        }
    }

    async handleForgotPassword(event) {
        event.preventDefault();
        
        const email = document.getElementById('reset-email').value;
        const sendBtn = document.getElementById('send-reset');
        const successDiv = document.getElementById('reset-success');

        // Show loading state
        this.setButtonLoading(sendBtn, true);

        try {
            await window.mockFirebase.auth.sendPasswordResetEmail(email);
            successDiv.style.display = 'block';
        } catch (error) {
            console.error('Password reset error:', error);
            alert('Error sending password reset email. Please try again.');
        } finally {
            this.setButtonLoading(sendBtn, false);
        }
    }

    async createUserProfile(user, name) {
        try {
            const userRef = window.mockFirebase.firestore.collection('users').doc(user.uid);
            await userRef.set({
                name: name,
                email: user.email,
                modulesCompleted: [],
                reflections: [],
                createdAt: new Date().toISOString()
            });
        } catch (error) {
            console.error('Error creating user profile:', error);
        }
    }

    async logout() {
        try {
            await window.mockFirebase.auth.signOut();
            window.location.href = 'index.html';
        } catch (error) {
            console.error('Logout error:', error);
        }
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

    showError(errorDiv, errorMessage, message) {
        if (errorDiv) {
            errorDiv.style.display = 'block';
            if (errorMessage) {
                errorMessage.textContent = message;
            }
        }
    }

    hideError(errorDiv) {
        if (errorDiv) {
            errorDiv.style.display = 'none';
        }
    }

    getCurrentUser() {
        return this.currentUser;
    }

    isAuthenticated() {
        return !!this.currentUser;
    }

    requireAuth(redirectTo = 'login.html') {
        if (!this.isAuthenticated()) {
            window.location.href = redirectTo;
            return false;
        }
        return true;
    }
}

// Initialize auth manager
const authManager = new AuthManager();

// Export for other modules
window.authManager = authManager;