// Dashboard functionality
class DashboardManager {
    constructor() {
        this.user = null;
        this.userProfile = null;
        this.modules = [];
        this.reflections = [];
        this.progressChart = null;
        this.init();
    }

    init() {
        this.checkAuthAndRender();
        this.setupEventListeners();
    }

    checkAuthAndRender() {
        window.authManager?.onAuthStateChanged((user) => {
            this.user = user;
            if (user) {
                this.showDashboard();
                this.loadDashboardData();
            } else {
                this.showAuthRequired();
            }
        });
    }

    showDashboard() {
        const loadingElement = document.getElementById('dashboard-loading');
        const notAuthElement = document.getElementById('not-authenticated');
        const dashboardContent = document.getElementById('dashboard-content');

        if (loadingElement) loadingElement.style.display = 'none';
        if (notAuthElement) notAuthElement.style.display = 'none';
        if (dashboardContent) dashboardContent.style.display = 'block';
    }

    showAuthRequired() {
        const loadingElement = document.getElementById('dashboard-loading');
        const notAuthElement = document.getElementById('not-authenticated');
        const dashboardContent = document.getElementById('dashboard-content');

        if (loadingElement) loadingElement.style.display = 'none';
        if (notAuthElement) notAuthElement.style.display = 'block';
        if (dashboardContent) dashboardContent.style.display = 'none';
    }

    async loadDashboardData() {
        try {
            // Load user profile
            await this.loadUserProfile();
            
            // Load modules
            await this.loadModules();
            
            // Load reflections
            await this.loadReflections();
            
            // Update UI
            this.updateDashboardUI();
            this.createProgressChart();
            this.populateReflectionModules();
            this.renderReflections();
            this.renderBadges();

        } catch (error) {
            console.error('Error loading dashboard data:', error);
        }
    }

    async loadUserProfile() {
        if (!this.user) return;

        try {
            const userDoc = await window.mockFirebase.firestore
                .collection('users')
                .doc(this.user.uid)
                .get();

            if (userDoc.exists) {
                this.userProfile = userDoc.data();
            }
        } catch (error) {
            console.error('Error loading user profile:', error);
        }
    }

    async loadModules() {
        try {
            const modulesSnapshot = await window.mockFirebase.firestore
                .collection('fip_modules')
                .orderBy('order')
                .get();

            this.modules = modulesSnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
        } catch (error) {
            console.error('Error loading modules:', error);
        }
    }

    async loadReflections() {
        if (!this.user) return;

        try {
            const reflectionsSnapshot = await window.mockFirebase.firestore
                .collection('reflections')
                .where('facultyId', '==', this.user.uid)
                .orderBy('timestamp', 'desc')
                .get();

            this.reflections = reflectionsSnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
        } catch (error) {
            console.error('Error loading reflections:', error);
        }
    }

    updateDashboardUI() {
        // Update welcome message
        const userNameElement = document.getElementById('user-name');
        if (userNameElement && this.userProfile) {
            userNameElement.textContent = this.userProfile.name || this.user.email;
        }

        // Update stats
        const completedModules = this.userProfile?.modulesCompleted?.length || 0;
        const totalModules = this.modules.length;
        const remainingModules = totalModules - completedModules;
        const percentage = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;
        const badges = this.calculateBadges(completedModules);

        this.updateStatCard('completed-modules', completedModules);
        this.updateStatCard('remaining-modules', remainingModules);
        this.updateStatCard('completion-percentage', `${percentage}%`);
        this.updateStatCard('badges-earned', badges);
    }

    updateStatCard(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = value;
        }
    }

    createProgressChart() {
        const canvas = document.getElementById('progressChart');
        if (!canvas || !window.Chart) return;

        const completedModules = this.userProfile?.modulesCompleted?.length || 0;
        const totalModules = this.modules.length;
        const remainingModules = totalModules - completedModules;

        // Destroy existing chart if it exists
        if (this.progressChart) {
            this.progressChart.destroy();
        }

        const ctx = canvas.getContext('2d');
        this.progressChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Completed Modules', 'Remaining Modules'],
                datasets: [{
                    data: [completedModules, remainingModules],
                    backgroundColor: [
                        '#10b981', // Success color
                        '#e2e8f0'  // Neutral color
                    ],
                    borderWidth: 0,
                    cutout: '70%'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            usePointStyle: true,
                            font: {
                                size: 14
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const label = context.label;
                                const value = context.parsed;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                },
                elements: {
                    arc: {
                        borderWidth: 0
                    }
                }
            },
            plugins: [{
                beforeDraw: function(chart) {
                    const width = chart.width;
                    const height = chart.height;
                    const ctx = chart.ctx;
                    
                    ctx.restore();
                    const fontSize = (height / 200).toFixed(2);
                    ctx.font = fontSize + "em Arial";
                    ctx.textBaseline = "middle";
                    ctx.fillStyle = "#1e3a8a";
                    
                    const percentage = totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;
                    const text = `${percentage}%`;
                    const textX = Math.round((width - ctx.measureText(text).width) / 2);
                    const textY = height / 2;
                    
                    ctx.fillText(text, textX, textY);
                    ctx.save();
                }
            }]
        });
    }

    populateReflectionModules() {
        const select = document.getElementById('reflection-module');
        if (!select) return;

        // Clear existing options except the first one
        select.innerHTML = '<option value="">Choose a module...</option>';

        // Add modules that the user has completed
        const completedModuleIds = this.userProfile?.modulesCompleted || [];
        const completedModules = this.modules.filter(module => 
            completedModuleIds.includes(module.id)
        );

        completedModules.forEach(module => {
            const option = document.createElement('option');
            option.value = module.id;
            option.textContent = module.title;
            select.appendChild(option);
        });
    }

    renderReflections() {
        const reflectionsList = document.getElementById('reflections-list');
        const noReflections = document.getElementById('no-reflections');

        if (!reflectionsList) return;

        if (this.reflections.length === 0) {
            reflectionsList.style.display = 'none';
            if (noReflections) noReflections.style.display = 'block';
            return;
        }

        reflectionsList.style.display = 'block';
        if (noReflections) noReflections.style.display = 'none';

        reflectionsList.innerHTML = '';

        this.reflections.forEach(reflection => {
            const module = this.modules.find(m => m.id === reflection.moduleId);
            const reflectionElement = this.createReflectionElement(reflection, module);
            reflectionsList.appendChild(reflectionElement);
        });
    }

    createReflectionElement(reflection, module) {
        const element = document.createElement('div');
        element.className = 'reflection-item';
        
        const date = new Date(reflection.timestamp).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });

        element.innerHTML = `
            <div class="reflection-header">
                <div class="reflection-module">${module ? module.title : 'Unknown Module'}</div>
                <div class="reflection-date">${date}</div>
            </div>
            <div class="reflection-text">${reflection.text}</div>
        `;

        return element;
    }

    renderBadges() {
        const badgesContainer = document.getElementById('badges-container');
        const noBadges = document.getElementById('no-badges');

        if (!badgesContainer) return;

        const completedCount = this.userProfile?.modulesCompleted?.length || 0;
        const badges = this.getBadges(completedCount);

        if (badges.length === 0) {
            badgesContainer.style.display = 'none';
            if (noBadges) noBadges.style.display = 'block';
            return;
        }

        badgesContainer.style.display = 'grid';
        if (noBadges) noBadges.style.display = 'none';

        badgesContainer.innerHTML = '';

        badges.forEach(badge => {
            const badgeElement = this.createBadgeElement(badge);
            badgesContainer.appendChild(badgeElement);
        });
    }

    createBadgeElement(badge) {
        const element = document.createElement('div');
        element.className = 'badge-item';
        element.innerHTML = `
            <div class="badge-icon">
                <i class="fas ${badge.icon}"></i>
            </div>
            <div class="badge-name">${badge.name}</div>
            <div class="badge-date">${badge.date}</div>
        `;
        return element;
    }

    getBadges(completedCount) {
        const badges = [];
        const today = new Date().toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        if (completedCount >= 1) {
            badges.push({
                name: 'Getting Started',
                icon: 'fa-star',
                date: today
            });
        }

        if (completedCount >= 3) {
            badges.push({
                name: 'Halfway There',
                icon: 'fa-medal',
                date: today
            });
        }

        if (completedCount >= 6) {
            badges.push({
                name: 'Programme Complete',
                icon: 'fa-trophy',
                date: today
            });
        }

        return badges;
    }

    calculateBadges(completedCount) {
        return this.getBadges(completedCount).length;
    }

    setupEventListeners() {
        // Reflection form submission
        const reflectionForm = document.getElementById('reflection-form');
        if (reflectionForm) {
            reflectionForm.addEventListener('submit', (e) => this.handleReflectionSubmit(e));
        }
    }

    async handleReflectionSubmit(event) {
        event.preventDefault();

        const moduleId = document.getElementById('reflection-module').value;
        const text = document.getElementById('reflection-text').value;

        if (!moduleId || !text.trim()) {
            alert('Please select a module and enter your reflection');
            return;
        }

        try {
            // Add reflection to Firestore
            await window.mockFirebase.firestore.collection('reflections').add({
                facultyId: this.user.uid,
                moduleId: moduleId,
                text: text.trim(),
                timestamp: new Date().toISOString()
            });

            // Clear form
            document.getElementById('reflection-form').reset();

            // Reload reflections
            await this.loadReflections();
            this.renderReflections();

            // Show success message
            this.showSuccessMessage('Reflection added successfully!');

        } catch (error) {
            console.error('Error adding reflection:', error);
            alert('Error adding reflection. Please try again.');
        }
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
}

// Initialize dashboard manager when page loads
document.addEventListener('DOMContentLoaded', () => {
    new DashboardManager();
});