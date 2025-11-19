// Trainer Dashboard Functions
const TRAINER_SCHEDULES_KEY = 'sgms_trainer_schedules';
const MEMBER_ACTIVITY_KEY = 'sgms_member_activity';

function loadTrainerDashboard() {
    const user = getCurrentUser();
    if (!user) return;
    
    const container = document.getElementById('dashboardContainer');
    container.innerHTML = `
        <div class="dashboard-header fade-in">
            <div>
                <h1>Welcome, ${user.name}! 💪</h1>
                <p>Trainer Dashboard</p>
            </div>
            <button class="btn btn-danger" onclick="logout()">Logout</button>
        </div>
        
        <div class="dashboard-content">
            <!-- Trainer Stats -->
            <div class="card fade-in">
                <h3>Your Stats</h3>
                <div class="stats-grid">
                    <div class="stat-box">
                        <h4>24</h4>
                        <p>Active Clients</p>
                    </div>
                    <div class="stat-box">
                        <h4>${user.rating || 4.5} ⭐</h4>
                        <p>Rating</p>
                    </div>
                    <div class="stat-box">
                        <h4>156</h4>
                        <p>Sessions This Month</p>
                    </div>
                    <div class="stat-box">
                        <h4>${user.specialization || 'General'}</h4>
                        <p>Specialization</p>
                    </div>
                </div>
            </div>
            
            <!-- Schedule Management -->
            <div class="card fade-in">
                <h3>📅 Your Schedule</h3>
                <button class="btn btn-primary" onclick="showAddScheduleForm()">Add New Schedule</button>
                <div id="scheduleForm" style="display: none; margin-top: 20px;">
                    <form onsubmit="return addTrainerSchedule(event)">
                        <div class="form-group">
                            <label>Date</label>
                            <input type="date" id="scheduleDate" required>
                        </div>
                        <div class="form-group">
                            <label>Time Slot</label>
                            <select id="scheduleTime" required>
                                <option value="06:00-07:00">06:00 AM - 07:00 AM</option>
                                <option value="07:00-08:00">07:00 AM - 08:00 AM</option>
                                <option value="08:00-09:00">08:00 AM - 09:00 AM</option>
                                <option value="09:00-10:00">09:00 AM - 10:00 AM</option>
                                <option value="10:00-11:00">10:00 AM - 11:00 AM</option>
                                <option value="16:00-17:00">04:00 PM - 05:00 PM</option>
                                <option value="17:00-18:00">05:00 PM - 06:00 PM</option>
                                <option value="18:00-19:00">06:00 PM - 07:00 PM</option>
                                <option value="19:00-20:00">07:00 PM - 08:00 PM</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Session Type</label>
                            <select id="sessionType" required>
                                <option value="Personal Training">Personal Training</option>
                                <option value="Group Class">Group Class</option>
                                <option value="Consultation">Consultation</option>
                            </select>
                        </div>
                        <button type="submit" class="btn btn-primary">Save Schedule</button>
                        <button type="button" class="btn btn-outline" onclick="hideAddScheduleForm()">Cancel</button>
                    </form>
                </div>
                <div id="trainerSchedule" style="margin-top: 20px;"></div>
            </div>
            
            <!-- Assign Workouts -->
            <div class="card fade-in">
                <h3>Assign Workouts to Members</h3>
                <button class="btn btn-primary" onclick="showAssignWorkoutForm()">Assign New Workout</button>
                <div id="assignWorkoutForm" style="display: none; margin-top: 20px;">
                    <form onsubmit="return assignWorkout(event)">
                        <div class="form-group">
                            <label>Select Member</label>
                            <select id="memberSelect" required></select>
                        </div>
                        <div class="form-group">
                            <label>Workout Name</label>
                            <input type="text" id="workoutName" placeholder="e.g., Upper Body Strength" required>
                        </div>
                        <div class="form-group">
                            <label>Exercises</label>
                            <textarea id="workoutExercises" rows="4" placeholder="List exercises..." required></textarea>
                        </div>
                        <div class="form-group">
                            <label>Duration (minutes)</label>
                            <input type="number" id="workoutDuration" value="60" required>
                        </div>
                        <button type="submit" class="btn btn-primary">Assign Workout</button>
                        <button type="button" class="btn btn-outline" onclick="hideAssignWorkoutForm()">Cancel</button>
                    </form>
                </div>
                <div id="assignedWorkouts" style="margin-top: 20px;"></div>
            </div>
            
            <!-- Member Activity -->
            <div class="card fade-in">
                <h3>Member Activity Monitor</h3>
                <div id="memberActivity"></div>
            </div>
        </div>
    `;
    
    loadTrainerSchedule();
    loadMembersList();
    loadAssignedWorkouts();
    loadMemberActivity();
}

function showAddScheduleForm() {
    document.getElementById('scheduleForm').style.display = 'block';
    document.getElementById('scheduleDate').min = new Date().toISOString().split('T')[0];
}

function hideAddScheduleForm() {
    document.getElementById('scheduleForm').style.display = 'none';
}

function addTrainerSchedule(event) {
    event.preventDefault();
    
    const user = getCurrentUser();
    const date = document.getElementById('scheduleDate').value;
    const time = document.getElementById('scheduleTime').value;
    const type = document.getElementById('sessionType').value;
    
    let schedules = JSON.parse(localStorage.getItem(TRAINER_SCHEDULES_KEY)) || {};
    if (!schedules[user.id]) schedules[user.id] = [];
    
    schedules[user.id].push({
        id: Date.now(),
        date,
        time,
        type,
        status: 'Available'
    });
    
    localStorage.setItem(TRAINER_SCHEDULES_KEY, JSON.stringify(schedules));
    
    showNotification('Schedule added successfully!', 'success');
    hideAddScheduleForm();
    loadTrainerSchedule();
    
    return false;
}

function loadTrainerSchedule() {
    const user = getCurrentUser();
    let schedules = JSON.parse(localStorage.getItem(TRAINER_SCHEDULES_KEY)) || {};
    const userSchedules = schedules[user.id] || [];
    
    const container = document.getElementById('trainerSchedule');
    
    if (userSchedules.length === 0) {
        container.innerHTML = '<p>No schedules yet. Add your availability!</p>';
        return;
    }
    
    const sortedSchedules = userSchedules.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Type</th>
                    <th>Status</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                ${sortedSchedules.map(schedule => `
                    <tr>
                        <td>${formatDate(schedule.date)}</td>
                        <td>${schedule.time}</td>
                        <td>${schedule.type}</td>
                        <td><span class="status-badge status-active">${schedule.status}</span></td>
                        <td><button class="btn btn-outline" onclick="deleteSchedule(${schedule.id})">Delete</button></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function deleteSchedule(scheduleId) {
    const user = getCurrentUser();
    let schedules = JSON.parse(localStorage.getItem(TRAINER_SCHEDULES_KEY)) || {};
    
    schedules[user.id] = schedules[user.id].filter(s => s.id !== scheduleId);
    localStorage.setItem(TRAINER_SCHEDULES_KEY, JSON.stringify(schedules));
    
    showNotification('Schedule deleted!', 'success');
    loadTrainerSchedule();
}

function showAssignWorkoutForm() {
    document.getElementById('assignWorkoutForm').style.display = 'block';
}

function hideAssignWorkoutForm() {
    document.getElementById('assignWorkoutForm').style.display = 'none';
}

function loadMembersList() {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const members = users.filter(u => u.role === 'member');
    
    const select = document.getElementById('memberSelect');
    if (!select) return;
    
    select.innerHTML = '<option value="">-- Select Member --</option>' +
        members.map(member => `<option value="${member.id}">${member.name}</option>`).join('');
}

function assignWorkout(event) {
    event.preventDefault();
    
    const memberId = parseInt(document.getElementById('memberSelect').value);
    const workoutName = document.getElementById('workoutName').value;
    const exercises = document.getElementById('workoutExercises').value;
    const duration = document.getElementById('workoutDuration').value;
    const trainer = getCurrentUser();
    
    let workouts = JSON.parse(localStorage.getItem(WORKOUTS_KEY)) || {};
    if (!workouts[memberId]) workouts[memberId] = [];
    
    workouts[memberId].push({
        id: Date.now(),
        name: workoutName,
        exercises,
        duration,
        trainer: trainer.name,
        assignedDate: new Date().toISOString().split('T')[0],
        completed: false
    });
    
    localStorage.setItem(WORKOUTS_KEY, JSON.stringify(workouts));
    
    showNotification('Workout assigned successfully!', 'success');
    hideAssignWorkoutForm();
    loadAssignedWorkouts();
    
    return false;
}

function loadAssignedWorkouts() {
    let workouts = JSON.parse(localStorage.getItem(WORKOUTS_KEY)) || {};
    const container = document.getElementById('assignedWorkouts');
    
    const allWorkouts = [];
    Object.keys(workouts).forEach(memberId => {
        const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
        const member = users.find(u => u.id === parseInt(memberId));
        
        workouts[memberId].forEach(workout => {
            allWorkouts.push({
                ...workout,
                memberName: member ? member.name : 'Unknown'
            });
        });
    });
    
    if (allWorkouts.length === 0) {
        container.innerHTML = '<p>No workouts assigned yet.</p>';
        return;
    }
    
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Member</th>
                    <th>Workout</th>
                    <th>Duration</th>
                    <th>Assigned Date</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${allWorkouts.map(workout => `
                    <tr>
                        <td>${workout.memberName}</td>
                        <td>${workout.name}</td>
                        <td>${workout.duration} min</td>
                        <td>${formatDate(workout.assignedDate)}</td>
                        <td><span class="status-badge ${workout.completed ? 'status-active' : 'status-pending'}">
                            ${workout.completed ? 'Completed' : 'Pending'}
                        </span></td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function loadMemberActivity() {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const members = users.filter(u => u.role === 'member');
    const attendance = JSON.parse(localStorage.getItem(ATTENDANCE_KEY)) || {};
    
    const container = document.getElementById('memberActivity');
    
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Member</th>
                    <th>Total Sessions</th>
                    <th>Last Attendance</th>
                    <th>Progress</th>
                </tr>
            </thead>
            <tbody>
                ${members.map(member => {
                    const memberAttendance = attendance[member.id] || [];
                    const lastAttendance = memberAttendance.length > 0 
                        ? memberAttendance[memberAttendance.length - 1] 
                        : 'Never';
                    
                    return `
                        <tr>
                            <td>${member.name}</td>
                            <td>${memberAttendance.length}</td>
                            <td>${lastAttendance !== 'Never' ? formatDate(lastAttendance) : lastAttendance}</td>
                            <td><div class="progress-bar" style="height: 20px;">
                                <div class="progress-fill" style="width: ${member.progress || 0}%; font-size: 0.8rem;">
                                    ${member.progress || 0}%
                                </div>
                            </div></td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;
}
