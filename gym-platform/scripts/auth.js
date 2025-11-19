// Authentication System with Local Storage
const AUTH_KEY = 'sgms_auth';
const USERS_KEY = 'sgms_users';

// Initialize with demo users
function initializeUsers() {
    if (!localStorage.getItem(USERS_KEY)) {
        const demoUsers = [
            {
                id: 1,
                name: 'John Doe',
                email: 'member@gym.com',
                password: 'member123',
                role: 'member',
                joinDate: '2024-01-15',
                subscription: 'Premium',
                subscriptionEnd: '2025-12-31',
                attendance: 45,
                progress: 75
            },
            {
                id: 2,
                name: 'Sarah Smith',
                email: 'trainer@gym.com',
                password: 'trainer123',
                role: 'trainer',
                joinDate: '2023-06-10',
                specialization: 'Strength Training',
                rating: 4.8
            },
            {
                id: 3,
                name: 'Admin User',
                email: 'admin@gym.com',
                password: 'admin123',
                role: 'admin',
                joinDate: '2023-01-01'
            }
        ];
        localStorage.setItem(USERS_KEY, JSON.stringify(demoUsers));
    }
}

// Encrypt password (simple hash for demo)
function hashPassword(password) {
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash = hash & hash;
    }
    return hash.toString(36);
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const role = document.getElementById('loginRole').value;
    
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const user = users.find(u => 
        u.email === email && 
        u.password === password && 
        u.role === role
    );
    
    if (user) {
        // Create session
        const session = {
            userId: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
            loginTime: new Date().toISOString()
        };
        
        localStorage.setItem(AUTH_KEY, JSON.stringify(session));
        
        // Show success message
        showNotification('Login successful! Loading dashboard...', 'success');
        
        // Close modal and load dashboard
        closeLogin();
        setTimeout(() => {
            loadDashboard(user.role);
        }, 500);
        
        return false;
    } else {
        showNotification('Invalid credentials! Try: member@gym.com / member123', 'error');
        return false;
    }
}

// Handle Register
function handleRegister(event) {
    event.preventDefault();
    
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const role = document.getElementById('registerRole').value;
    
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
        showNotification('Email already registered!', 'error');
        return false;
    }
    
    // Create new user
    const newUser = {
        id: users.length + 1,
        name,
        email,
        password,
        role,
        joinDate: new Date().toISOString().split('T')[0],
        subscription: role === 'member' ? 'Basic' : null,
        subscriptionEnd: role === 'member' ? getDatePlusMonths(1) : null,
        attendance: 0,
        progress: 0
    };
    
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    showNotification('Registration successful! Please login.', 'success');
    
    closeRegister();
    setTimeout(() => showLogin(), 500);
    
    return false;
}

// Logout
function logout() {
    localStorage.removeItem(AUTH_KEY);
    showNotification('Logged out successfully!', 'success');
    
    // Hide dashboard and show landing page
    document.getElementById('dashboardContainer').style.display = 'none';
    document.querySelector('.hero').style.display = 'flex';
    document.querySelector('.features').style.display = 'block';
    document.querySelector('.about').style.display = 'block';
    
    // Reset navbar
    const authButtons = document.querySelector('.auth-buttons');
    authButtons.innerHTML = `
        <button class="btn btn-outline" onclick="showLogin()">Login</button>
        <button class="btn btn-primary" onclick="showRegister()">Register</button>
    `;
}

// Get current user
function getCurrentUser() {
    const session = localStorage.getItem(AUTH_KEY);
    if (!session) return null;
    
    const sessionData = JSON.parse(session);
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    
    return users.find(u => u.id === sessionData.userId);
}

// Check if user is authenticated
function isAuthenticated() {
    return localStorage.getItem(AUTH_KEY) !== null;
}

// Modal Functions
function showLogin() {
    document.getElementById('loginModal').style.display = 'block';
}

function closeLogin() {
    document.getElementById('loginModal').style.display = 'none';
}

function showRegister() {
    document.getElementById('registerModal').style.display = 'block';
}

function closeRegister() {
    document.getElementById('registerModal').style.display = 'none';
}

// Close modals when clicking outside
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    
    if (event.target === loginModal) {
        closeLogin();
    }
    if (event.target === registerModal) {
        closeRegister();
    }
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 3000;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    `;
    
    if (type === 'success') {
        notification.style.background = '#2ecc71';
    } else if (type === 'error') {
        notification.style.background = '#e74c3c';
    } else {
        notification.style.background = '#3498db';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Helper function to add months to date
function getDatePlusMonths(months) {
    const date = new Date();
    date.setMonth(date.getMonth() + months);
    return date.toISOString().split('T')[0];
}

// Initialize on page load
initializeUsers();

// Check if user is already logged in
if (isAuthenticated()) {
    const user = getCurrentUser();
    if (user) {
        loadDashboard(user.role);
    }
}
