// Main Dashboard Loader
function loadDashboard(role) {
    // Hide landing page sections
    document.querySelector('.hero').style.display = 'none';
    document.querySelector('.features').style.display = 'none';
    document.querySelector('.about').style.display = 'none';
    
    // Show dashboard container
    const dashboardContainer = document.getElementById('dashboardContainer');
    dashboardContainer.style.display = 'block';
    
    // Update navbar
    const authButtons = document.querySelector('.auth-buttons');
    const user = getCurrentUser();
    authButtons.innerHTML = `
        <span style="color: white; margin-right: 15px;">Welcome, ${user.name}</span>
        <button class="btn btn-outline" onclick="logout()">Logout</button>
    `;
    
    // Load appropriate dashboard based on role
    switch(role) {
        case 'member':
            loadMemberDashboard();
            break;
        case 'trainer':
            loadTrainerDashboard();
            break;
        case 'admin':
            loadAdminDashboard();
            break;
        default:
            showNotification('Invalid user role!', 'error');
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Initialize dashboard if user is already logged in
document.addEventListener('DOMContentLoaded', function() {
    if (isAuthenticated()) {
        const user = getCurrentUser();
        if (user) {
            loadDashboard(user.role);
        }
    }
});
