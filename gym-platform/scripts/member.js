// Member Dashboard Functions
const ATTENDANCE_KEY = 'sgms_attendance';
const WORKOUTS_KEY = 'sgms_workouts';
const PROGRESS_KEY = 'sgms_progress';

function loadMemberDashboard() {
    const user = getCurrentUser();
    if (!user) return;
    
    const container = document.getElementById('dashboardContainer');
    container.innerHTML = `
        <div class="dashboard-header fade-in">
            <div>
                <h1>Welcome, ${user.name}! 👋</h1>
                <p>Member Dashboard</p>
            </div>
            <button class="btn btn-danger" onclick="logout()">Logout</button>
        </div>
        
        <div class="dashboard-content">
            <!-- Stats Overview -->
            <div class="card fade-in">
                <h3>Your Stats</h3>
                <div class="stats-grid">
                    <div class="stat-box">
                        <h4>${user.attendance || 0}</h4>
                        <p>Days Attended</p>
                    </div>
                    <div class="stat-box">
                        <h4>${user.subscription}</h4>
                        <p>Membership</p>
                    </div>
                    <div class="stat-box">
                        <h4>${user.progress || 0}%</h4>
                        <p>Goal Progress</p>
                    </div>
                    <div class="stat-box">
                        <h4>${calculateDaysLeft(user.subscriptionEnd)}</h4>
                        <p>Days Left</p>
                    </div>
                </div>
            </div>
            
            <!-- Attendance Tracking -->
            <div class="card fade-in">
                <h3>Attendance Tracking</h3>
                <button class="btn btn-primary" onclick="markAttendance()">Check In Today</button>
                <div id="attendanceHistory" style="margin-top: 20px;"></div>
            </div>
            
            <!-- Progress View -->
            <div class="card fade-in">
                <h3>Your Progress</h3>
                <div class="progress-section">
                    <p><strong>Weight Loss Goal</strong></p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${user.progress || 0}%">${user.progress || 0}%</div>
                    </div>
                    
                    <p style="margin-top: 20px;"><strong>Workout Completion</strong></p>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 60%">60%</div>
                    </div>
                </div>
            </div>
            
            <!-- Workout Plan -->
            <div class="card fade-in">
                <h3>Your Workout Plan</h3>
                <div id="workoutPlan"></div>
            </div>
            
            <!-- Diet Suggestions -->
            <div class="card fade-in">
                <h3>🤖 AI Diet Suggestions</h3>
                <div id="dietSuggestions"></div>
            </div>
        </div>
    `;
    
    loadAttendanceHistory();
    loadWorkoutPlan();
    generateDietSuggestions();
}

function markAttendance() {
    const user = getCurrentUser();
    const today = new Date().toISOString().split('T')[0];
    
    let attendance = JSON.parse(localStorage.getItem(ATTENDANCE_KEY)) || {};
    if (!attendance[user.id]) attendance[user.id] = [];
    
    // Check if already checked in today
    if (attendance[user.id].includes(today)) {
        showNotification('You already checked in today!', 'info');
        return;
    }
    
    attendance[user.id].push(today);
    localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(attendance));
    
    // Update user attendance count
    const users = JSON.parse(localStorage.getItem(USERS_KEY));
    const userIndex = users.findIndex(u => u.id === user.id);
    users[userIndex].attendance = attendance[user.id].length;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    showNotification('Attendance marked successfully! 🎉', 'success');
    loadMemberDashboard();
}

function loadAttendanceHistory() {
    const user = getCurrentUser();
    let attendance = JSON.parse(localStorage.getItem(ATTENDANCE_KEY)) || {};
    const userAttendance = attendance[user.id] || [];
    
    const container = document.getElementById('attendanceHistory');
    
    if (userAttendance.length === 0) {
        container.innerHTML = '<p>No attendance records yet. Check in today!</p>';
        return;
    }
    
    const last7Days = userAttendance.slice(-7).reverse();
    
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${last7Days.map(date => `
                    <tr>
                        <td>${formatDate(date)}</td>
                        <td><span class="status-badge status-active">Present</span></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function loadWorkoutPlan() {
    const container = document.getElementById('workoutPlan');
    
    const workouts = [
        { day: 'Monday', exercises: 'Chest & Triceps - Bench Press, Push-ups, Dips', duration: '60 min' },
        { day: 'Tuesday', exercises: 'Back & Biceps - Pull-ups, Rows, Curls', duration: '60 min' },
        { day: 'Wednesday', exercises: 'Legs - Squats, Lunges, Leg Press', duration: '60 min' },
        { day: 'Thursday', exercises: 'Shoulders - Military Press, Lateral Raises', duration: '45 min' },
        { day: 'Friday', exercises: 'Full Body Circuit Training', duration: '50 min' },
        { day: 'Saturday', exercises: 'Cardio & Core', duration: '45 min' },
        { day: 'Sunday', exercises: 'Rest Day or Light Yoga', duration: '30 min' }
    ];
    
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Day</th>
                    <th>Exercises</th>
                    <th>Duration</th>
                </tr>
            </thead>
            <tbody>
                ${workouts.map(workout => `
                    <tr>
                        <td><strong>${workout.day}</strong></td>
                        <td>${workout.exercises}</td>
                        <td>${workout.duration}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function generateDietSuggestions() {
    const container = document.getElementById('dietSuggestions');
    
    // Simple AI-like recommendations based on goals
    const suggestions = {
        breakfast: ['Oatmeal with berries and almonds', 'Greek yogurt with granola', 'Protein smoothie with banana'],
        lunch: ['Grilled chicken with quinoa', 'Salmon with brown rice and veggies', 'Turkey wrap with avocado'],
        dinner: ['Lean steak with sweet potato', 'Baked fish with asparagus', 'Chicken stir-fry with vegetables'],
        snacks: ['Protein shake', 'Mixed nuts', 'Apple with peanut butter']
    };
    
    container.innerHTML = `
        <div class="diet-plan">
            <div style="margin-bottom: 20px; padding: 15px; background: #e8f5e9; border-radius: 8px;">
                <p><strong>🎯 Based on your goal: Weight Loss & Muscle Gain</strong></p>
                <p>Recommended daily intake: 2000 calories, 150g protein, 200g carbs, 60g fat</p>
            </div>
            
            <div style="display: grid; gap: 15px;">
                <div style="padding: 15px; background: #fff3e0; border-radius: 8px;">
                    <h4>🌅 Breakfast</h4>
                    <ul>
                        ${suggestions.breakfast.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
                
                <div style="padding: 15px; background: #e3f2fd; border-radius: 8px;">
                    <h4>🍽️ Lunch</h4>
                    <ul>
                        ${suggestions.lunch.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
                
                <div style="padding: 15px; background: #f3e5f5; border-radius: 8px;">
                    <h4>🌙 Dinner</h4>
                    <ul>
                        ${suggestions.dinner.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
                
                <div style="padding: 15px; background: #fce4ec; border-radius: 8px;">
                    <h4>🍎 Snacks</h4>
                    <ul>
                        ${suggestions.snacks.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `;
}

// Helper Functions
function calculateDaysLeft(endDate) {
    if (!endDate) return 0;
    const end = new Date(endDate);
    const today = new Date();
    const diffTime = end - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 0;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
