// Modules management
class ModulesManager {
    constructor() {
        this.modules = [];
        this.userModules = [];
        this.init();
    }

    init() {
        this.loadModules();
        this.setupEventListeners();
        this.checkAuthState();
    }

    checkAuthState() {
        window.authManager?.onAuthStateChanged((user) => {
            if (user) {
                this.loadUserProgress();
                this.showProgressSection();
            } else {
                this.hideProgressSection();
            }
        });
    }

    async loadModules() {
        const loadingElement = document.getElementById('loading-modules');
        const containerElement = document.getElementById('modules-container');
        const noModulesElement = document.getElementById('no-modules');

        try {
            if (loadingElement) loadingElement.style.display = 'flex';
            if (containerElement) containerElement.style.display = 'none';

            const modulesSnapshot = await window.mockFirebase.firestore
                .collection('fip_modules')
                .orderBy('order')
                .get();

            if (modulesSnapshot.empty) {
                if (noModulesElement) noModulesElement.style.display = 'block';
                if (loadingElement) loadingElement.style.display = 'none';
                return;
            }

            this.modules = modulesSnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            this.renderModules();

        } catch (error) {
            console.error('Error loading modules:', error);
            if (noModulesElement) noModulesElement.style.display = 'block';
        } finally {
            if (loadingElement) loadingElement.style.display = 'none';
            if (containerElement) containerElement.style.display = 'grid';
        }
    }

    async loadUserProgress() {
        const user = window.authManager?.getCurrentUser();
        if (!user) return;

        try {
            const userDoc = await window.mockFirebase.firestore
                .collection('users')
                .doc(user.uid)
                .get();

            if (userDoc.exists) {
                const userData = userDoc.data();
                this.userModules = userData.modulesCompleted || [];
                this.updateProgressDisplay();
                this.renderModules(); // Re-render with updated progress
            }
        } catch (error) {
            console.error('Error loading user progress:', error);
        }
    }

    renderModules() {
        const container = document.getElementById('modules-container');
        if (!container) return;

        container.innerHTML = '';

        this.modules.forEach(module => {
            const moduleCard = this.createModuleCard(module);
            container.appendChild(moduleCard);
        });
    }

    createModuleCard(module) {
        const isCompleted = this.userModules.includes(module.id);
        const user = window.authManager?.getCurrentUser();
        
        const card = document.createElement('div');
        card.className = 'module-card';
        card.innerHTML = `
            <div class="module-header">
                <div class="module-number">${module.order}</div>
                <div class="module-info">
                    <h3>${module.title}</h3>
                </div>
            </div>
            <div class="module-description">
                ${module.description}
            </div>
            <div class="module-actions">
                ${user ? this.createModuleButtons(module, isCompleted) : this.createGuestButton()}
                <div class="module-status ${isCompleted ? 'status-completed' : 'status-not-started'}">
                    <i class="fas ${isCompleted ? 'fa-check-circle' : 'fa-circle'}"></i>
                    <span>${isCompleted ? 'Completed' : 'Not Started'}</span>
                </div>
            </div>
        `;

        return card;
    }

    createModuleButtons(module, isCompleted) {
        if (isCompleted) {
            return `<button class="btn btn-completed" disabled>
                <i class="fas fa-check"></i> Completed
            </button>`;
        } else {
            return `
                <button class="btn btn-start" onclick="modulesManager.startModule('${module.id}', '${module.title}', '${module.description}')">
                    <i class="fas fa-play"></i> Start Module
                </button>
            `;
        }
    }

    createGuestButton() {
        return `<a href="login.html" class="btn btn-start">
            <i class="fas fa-sign-in-alt"></i> Login to Start
        </a>`;
    }

    startModule(moduleId, title, description) {
        // Open module modal
        this.openModuleModal(moduleId, title, description);
    }

    openModuleModal(moduleId, title, description) {
        const modal = document.getElementById('module-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalDescription = document.getElementById('modal-description');
        const completeBtn = document.getElementById('complete-module-btn');
        const startBtn = document.getElementById('start-module-btn');

        if (modalTitle) modalTitle.textContent = title;
        if (modalDescription) modalDescription.textContent = description;

        // Setup buttons
        if (completeBtn) {
            completeBtn.onclick = () => this.completeModule(moduleId);
        }

        if (startBtn) {
            startBtn.onclick = () => {
                // In a real implementation, this would load module content
                alert('Module content would be loaded here in the full implementation.');
            };
        }

        if (modal) {
            modal.style.display = 'flex';
        }
    }

    async completeModule(moduleId) {
        const user = window.authManager?.getCurrentUser();
        if (!user) {
            alert('Please log in to complete modules');
            return;
        }

        try {
            const userRef = window.mockFirebase.firestore.collection('users').doc(user.uid);
            const userDoc = await userRef.get();
            
            if (userDoc.exists) {
                const userData = userDoc.data();
                const completedModules = userData.modulesCompleted || [];
                
                if (!completedModules.includes(moduleId)) {
                    completedModules.push(moduleId);
                    
                    await userRef.update({
                        modulesCompleted: completedModules
                    });

                    this.userModules = completedModules;
                    this.updateProgressDisplay();
                    this.renderModules();
                    this.closeModal();
                    
                    // Show success message
                    this.showSuccessMessage('Module completed successfully!');
                }
            }
        } catch (error) {
            console.error('Error completing module:', error);
            alert('Error completing module. Please try again.');
        }
    }

    updateProgressDisplay() {
        const completedCount = this.userModules.length;
        const totalCount = this.modules.length;
        const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
        const remainingCount = totalCount - completedCount;

        // Update progress section
        const completedElement = document.getElementById('completed-count');
        const remainingElement = document.getElementById('remaining-count');
        const percentageElement = document.getElementById('progress-percentage');
        const progressFill = document.getElementById('progress-fill');

        if (completedElement) completedElement.textContent = completedCount;
        if (remainingElement) remainingElement.textContent = remainingCount;
        if (percentageElement) percentageElement.textContent = `${percentage}%`;
        if (progressFill) progressFill.style.width = `${percentage}%`;
    }

    showProgressSection() {
        const progressSection = document.getElementById('progress-section');
        if (progressSection) {
            progressSection.style.display = 'block';
        }
    }

    hideProgressSection() {
        const progressSection = document.getElementById('progress-section');
        if (progressSection) {
            progressSection.style.display = 'none';
        }
    }

    closeModal() {
        const modal = document.getElementById('module-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    setupEventListeners() {
        // Modal close functionality
        const modal = document.getElementById('module-modal');
        const closeBtn = modal?.querySelector('.modal-close');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => this.closeModal());
        }

        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal();
                }
            });
        }

        // Escape key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    showSuccessMessage(message) {
        // Create and show a temporary success message
        const successDiv = document.createElement('div');
        successDiv.className = 'alert alert-success';
        successDiv.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <p>${message}</p>
        `;
        successDiv.style.position = 'fixed';
        successDiv.style.top = '100px';
        successDiv.style.right = '20px';
        successDiv.style.zIndex = '9999';
        successDiv.style.minWidth = '300px';
        successDiv.style.boxShadow = 'var(--shadow-lg)';

        document.body.appendChild(successDiv);

        // Remove after 3 seconds
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.parentNode.removeChild(successDiv);
            }
        }, 3000);
    }

    getUserProgress() {
        return {
            completed: this.userModules.length,
            total: this.modules.length,
            percentage: this.modules.length > 0 ? Math.round((this.userModules.length / this.modules.length) * 100) : 0
        };
    }

    getModules() {
        return this.modules;
    }

    getUserCompletedModules() {
        return this.userModules;
    }
}

// Initialize modules manager
const modulesManager = new ModulesManager();

// Export for other modules
window.modulesManager = modulesManager;