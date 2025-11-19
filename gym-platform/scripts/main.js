// Main JavaScript File - Navigation and General Functions

// Hamburger Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu when clicking nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
        } else {
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all feature cards and sections
    document.querySelectorAll('.feature-card, .card').forEach(el => {
        observer.observe(el);
    });
});

// Scroll to Features Section
function scrollToFeatures() {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
        featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Demo Data Initialization
function initializeDemoData() {
    // This function is called from auth.js
    // Additional demo data can be initialized here
    
    // Initialize attendance data if empty
    if (!localStorage.getItem(ATTENDANCE_KEY)) {
        const demoAttendance = {
            1: [
                '2024-11-10', '2024-11-12', '2024-11-14', '2024-11-16', '2024-11-18'
            ]
        };
        localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(demoAttendance));
    }
}

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function getRandomColor() {
    const colors = [
        '#ff6b35', '#004e89', '#f7931e', '#2ecc71', '#3498db', '#9b59b6'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

// Handle form validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

// Add custom validation to forms
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const emailInputs = form.querySelectorAll('input[type="email"]');
            const passwordInputs = form.querySelectorAll('input[type="password"]');
            
            emailInputs.forEach(input => {
                if (!validateEmail(input.value)) {
                    e.preventDefault();
                    showNotification('Please enter a valid email address', 'error');
                    input.focus();
                }
            });
            
            passwordInputs.forEach(input => {
                if (!validatePassword(input.value)) {
                    e.preventDefault();
                    showNotification('Password must be at least 6 characters', 'error');
                    input.focus();
                }
            });
        });
    });
});

// Add animation styles dynamically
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
        animation: slideIn 0.3s ease;
    }
`;
document.head.appendChild(style);

// Console welcome message
console.log('%c🏋️ Smart Gym Management System', 'color: #ff6b35; font-size: 20px; font-weight: bold;');
console.log('%cDemo Credentials:', 'color: #004e89; font-size: 14px; font-weight: bold;');
console.log('Member: member@gym.com / member123');
console.log('Trainer: trainer@gym.com / trainer123');
console.log('Admin: admin@gym.com / admin123');

// Initialize demo data
initializeDemoData();

// Export functions for use in other scripts
window.scrollToFeatures = scrollToFeatures;
window.formatCurrency = formatCurrency;
window.getRandomColor = getRandomColor;
