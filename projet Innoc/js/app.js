// ========== Global Variables ==========
const userSession = {
    isLoggedIn: false,
    userType: null,
    userName: null
};

// ========== Login Form Handler ==========
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');

    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const userType = document.getElementById('userType').value;

            // Simulate authentication (in production, this would be an API call)
            if (email && password) {
                // Store user session
                userSession.isLoggedIn = true;
                userSession.userType = userType;
                userSession.userName = email.split('@')[0];

                // Store in localStorage
                localStorage.setItem('userSession', JSON.stringify(userSession));

                // Redirect based on user type
                if (userType === 'student') {
                    window.location.href = 'student/dashboard.html';
                } else if (userType === 'admin') {
                    window.location.href = 'admin/dashboard.html';
                }
            } else {
                alert('Veuillez remplir tous les champs');
            }
        });
    }

    // Check if user is logged in
    const storedSession = localStorage.getItem('userSession');
    if (storedSession) {
        Object.assign(userSession, JSON.parse(storedSession));
    }

    // Initialize page-specific functions
    initializePageFeatures();
});

// ========== Page Initialization ==========
function initializePageFeatures() {
    // Profile form handlers
    const profileForm = document.getElementById('profileForm');
    const adminProfileForm = document.getElementById('adminProfileForm');
    const passwordForm = document.getElementById('passwordForm');

    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileUpdate);
    }

    if (adminProfileForm) {
        adminProfileForm.addEventListener('submit', handleProfileUpdate);
    }

    if (passwordForm) {
        passwordForm.addEventListener('submit', handlePasswordChange);
    }

    // Filter handlers
    const buildingFilter = document.getElementById('buildingFilter');
    const periodFilter = document.getElementById('periodFilter');
    const viewFilter = document.getElementById('viewFilter');

    if (buildingFilter) {
        buildingFilter.addEventListener('change', handleFilterChange);
    }

    if (periodFilter) {
        periodFilter.addEventListener('change', handleFilterChange);
    }

    if (viewFilter) {
        viewFilter.addEventListener('change', handleFilterChange);
    }

    // Search handler
    const searchUser = document.getElementById('searchUser');
    if (searchUser) {
        searchUser.addEventListener('input', handleUserSearch);
    }
}

// ========== Form Handlers ==========
function handleProfileUpdate(e) {
    e.preventDefault();

    // Simulate API call
    showNotification('Profil mis à jour avec succès', 'success');

    // In production, this would be an API call
    console.log('Profile update submitted');
}

function handlePasswordChange(e) {
    e.preventDefault();

    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (newPassword !== confirmPassword) {
        showNotification('Les mots de passe ne correspondent pas', 'error');
        return;
    }

    if (newPassword.length < 8) {
        showNotification('Le mot de passe doit contenir au moins 8 caractères', 'error');
        return;
    }

    // Simulate API call
    showNotification('Mot de passe modifié avec succès', 'success');

    // Reset form
    e.target.reset();
}

// ========== Filter Handlers ==========
function handleFilterChange(e) {
    const filterType = e.target.id;
    const filterValue = e.target.value;

    console.log(`Filter ${filterType} changed to: ${filterValue}`);

    // In production, this would trigger data refresh
    showNotification('Filtres appliqués', 'info');
}

function handleUserSearch(e) {
    const searchTerm = e.target.value.toLowerCase();

    console.log(`Searching for: ${searchTerm}`);

    // In production, this would filter the user table
    // For now, we just log the search term
}

// ========== Notification System ==========
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background-color: ${getNotificationColor(type)};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;

    // Add to page
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        warning: '#f59e0b',
        info: '#3b82f6'
    };
    return colors[type] || colors.info;
}

// ========== Data Simulation Functions ==========
function simulateRealTimeData() {
    // Simulate real-time consumption data updates
    // This would be replaced with WebSocket or polling in production
    setInterval(() => {
        // Update consumption values
        const consumptionElements = document.querySelectorAll('.stat-card-value');
        consumptionElements.forEach(el => {
            if (el.textContent.includes('kWh')) {
                // Random small variation
                const currentValue = parseFloat(el.textContent);
                const variation = (Math.random() - 0.5) * 0.5;
                const newValue = (currentValue + variation).toFixed(1);
                el.textContent = `${newValue} kWh`;
            }
        });
    }, 10000); // Update every 10 seconds
}

// ========== Utility Functions ==========
function formatDate(date) {
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(date).toLocaleDateString('fr-FR', options);
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
    }).format(amount);
}

function formatNumber(number) {
    return new Intl.NumberFormat('fr-FR').format(number);
}

// ========== Export Functions ==========
function exportData(format = 'csv') {
    console.log(`Exporting data in ${format} format...`);
    showNotification('Export en cours...', 'info');

    // Simulate export delay
    setTimeout(() => {
        showNotification('Données exportées avec succès', 'success');
    }, 2000);
}

// ========== Chart Helper Functions ==========
function createGradient(ctx, color1, color2) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, color1);
    gradient.addColorStop(1, color2);
    return gradient;
}

// ========== Animation Styles ==========
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }

    .notification {
        animation: slideIn 0.3s ease-out;
    }
`;
document.head.appendChild(style);

// ========== Initialize Real-time Updates ==========
// Uncomment to enable real-time data simulation
// simulateRealTimeData();

// ========== Console Welcome Message ==========
console.log('%c🌿 EcoLogement - Système de gestion énergétique', 'color: #10b981; font-size: 16px; font-weight: bold;');
console.log('%cVersion 1.0.0', 'color: #6b7280; font-size: 12px;');
console.log('%c© 2026 EcoLogement - Tous droits réservés', 'color: #6b7280; font-size: 10px;');
