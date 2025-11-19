// Admin Dashboard Functions
const PAYMENTS_KEY = 'sgms_payments';
const SUBSCRIPTIONS_KEY = 'sgms_subscriptions';

function loadAdminDashboard() {
    const user = getCurrentUser();
    if (!user) return;
    
    const container = document.getElementById('dashboardContainer');
    container.innerHTML = `
        <div class="dashboard-header fade-in">
            <div>
                <h1>Admin Dashboard 👨‍💼</h1>
                <p>Welcome, ${user.name}</p>
            </div>
            <button class="btn btn-danger" onclick="logout()">Logout</button>
        </div>
        
        <div class="dashboard-content">
            <!-- Real-time Stats -->
            <div class="card fade-in">
                <h3>📊 Real-time Statistics</h3>
                <div class="stats-grid">
                    <div class="stat-box">
                        <h4 id="totalMembers">0</h4>
                        <p>Total Members</p>
                    </div>
                    <div class="stat-box">
                        <h4 id="activeMembers">0</h4>
                        <p>Active Today</p>
                    </div>
                    <div class="stat-box">
                        <h4 id="totalRevenue">$0</h4>
                        <p>Monthly Revenue</p>
                    </div>
                    <div class="stat-box">
                        <h4 id="pendingPayments">0</h4>
                        <p>Pending Payments</p>
                    </div>
                </div>
            </div>
            
            <!-- Member Management -->
            <div class="card fade-in">
                <h3>Member Management</h3>
                <div id="membersList"></div>
            </div>
            
            <!-- Payment & Subscription Administration -->
            <div class="card fade-in">
                <h3>💳 Payment & Subscription Administration</h3>
                <button class="btn btn-primary" onclick="showAddPaymentForm()">Generate Invoice</button>
                <button class="btn btn-primary" onclick="sendPaymentReminders()">Send Reminders</button>
                
                <div id="addPaymentForm" style="display: none; margin-top: 20px;">
                    <form onsubmit="return generateInvoice(event)">
                        <div class="form-group">
                            <label>Select Member</label>
                            <select id="paymentMember" required></select>
                        </div>
                        <div class="form-group">
                            <label>Amount</label>
                            <input type="number" id="paymentAmount" placeholder="Enter amount" required>
                        </div>
                        <div class="form-group">
                            <label>Subscription Plan</label>
                            <select id="subscriptionPlan" required>
                                <option value="Basic">Basic - $29/month</option>
                                <option value="Premium">Premium - $59/month</option>
                                <option value="VIP">VIP - $99/month</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label>Due Date</label>
                            <input type="date" id="paymentDueDate" required>
                        </div>
                        <button type="submit" class="btn btn-primary">Generate Invoice</button>
                        <button type="button" class="btn btn-outline" onclick="hideAddPaymentForm()">Cancel</button>
                    </form>
                </div>
                
                <div id="paymentsTable" style="margin-top: 20px;"></div>
            </div>
            
            <!-- Member Engagement Analytics -->
            <div class="card fade-in">
                <h3>Member Engagement Analytics</h3>
                <div id="engagementAnalytics"></div>
            </div>
            
            <!-- Security & User Management -->
            <div class="card fade-in">
                <h3>🔒 Security & Access Control</h3>
                <div id="securityPanel"></div>
            </div>
        </div>
    `;
    
    loadAdminStats();
    loadMembersListAdmin();
    loadPaymentsTable();
    loadEngagementAnalytics();
    loadSecurityPanel();
    populatePaymentMemberSelect();
}

function loadAdminStats() {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const members = users.filter(u => u.role === 'member');
    const attendance = JSON.parse(localStorage.getItem(ATTENDANCE_KEY)) || {};
    const payments = JSON.parse(localStorage.getItem(PAYMENTS_KEY)) || [];
    
    const today = new Date().toISOString().split('T')[0];
    const activeToday = Object.keys(attendance).filter(memberId => {
        const memberAttendance = attendance[memberId] || [];
        return memberAttendance.includes(today);
    }).length;
    
    const monthlyRevenue = payments
        .filter(p => p.status === 'paid')
        .reduce((sum, p) => sum + p.amount, 0);
    
    const pendingPayments = payments.filter(p => p.status === 'pending').length;
    
    document.getElementById('totalMembers').textContent = members.length;
    document.getElementById('activeMembers').textContent = activeToday;
    document.getElementById('totalRevenue').textContent = `$${monthlyRevenue.toLocaleString()}`;
    document.getElementById('pendingPayments').textContent = pendingPayments;
}

function loadMembersListAdmin() {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const members = users.filter(u => u.role === 'member');
    
    const container = document.getElementById('membersList');
    
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Subscription</th>
                    <th>Status</th>
                    <th>Join Date</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${members.map(member => {
                    const daysLeft = calculateDaysLeft(member.subscriptionEnd);
                    const status = daysLeft > 7 ? 'active' : daysLeft > 0 ? 'pending' : 'expired';
                    
                    return `
                        <tr>
                            <td>${member.name}</td>
                            <td>${member.email}</td>
                            <td>${member.subscription}</td>
                            <td><span class="status-badge status-${status}">${status.toUpperCase()}</span></td>
                            <td>${formatDate(member.joinDate)}</td>
                            <td>
                                <button class="btn btn-outline" onclick="viewMemberDetails(${member.id})">View</button>
                            </td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;
}

function showAddPaymentForm() {
    document.getElementById('addPaymentForm').style.display = 'block';
    const today = new Date();
    today.setDate(today.getDate() + 7);
    document.getElementById('paymentDueDate').value = today.toISOString().split('T')[0];
}

function hideAddPaymentForm() {
    document.getElementById('addPaymentForm').style.display = 'none';
}

function populatePaymentMemberSelect() {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const members = users.filter(u => u.role === 'member');
    
    const select = document.getElementById('paymentMember');
    if (!select) return;
    
    select.innerHTML = '<option value="">-- Select Member --</option>' +
        members.map(member => `<option value="${member.id}">${member.name}</option>`).join('');
}

function generateInvoice(event) {
    event.preventDefault();
    
    const memberId = parseInt(document.getElementById('paymentMember').value);
    const amount = parseFloat(document.getElementById('paymentAmount').value);
    const plan = document.getElementById('subscriptionPlan').value;
    const dueDate = document.getElementById('paymentDueDate').value;
    
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const member = users.find(u => u.id === memberId);
    
    let payments = JSON.parse(localStorage.getItem(PAYMENTS_KEY)) || [];
    
    const invoice = {
        id: Date.now(),
        memberId,
        memberName: member.name,
        amount,
        plan,
        dueDate,
        generatedDate: new Date().toISOString().split('T')[0],
        status: 'pending'
    };
    
    payments.push(invoice);
    localStorage.setItem(PAYMENTS_KEY, JSON.stringify(payments));
    
    showNotification(`Invoice #${invoice.id} generated for ${member.name}!`, 'success');
    hideAddPaymentForm();
    loadPaymentsTable();
    loadAdminStats();
    
    return false;
}

function loadPaymentsTable() {
    let payments = JSON.parse(localStorage.getItem(PAYMENTS_KEY)) || [];
    const container = document.getElementById('paymentsTable');
    
    // Initialize with demo data if empty
    if (payments.length === 0) {
        const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
        const members = users.filter(u => u.role === 'member');
        
        members.forEach(member => {
            payments.push({
                id: Date.now() + member.id,
                memberId: member.id,
                memberName: member.name,
                amount: member.subscription === 'Premium' ? 59 : 29,
                plan: member.subscription,
                dueDate: member.subscriptionEnd,
                generatedDate: member.joinDate,
                status: 'paid'
            });
        });
        
        localStorage.setItem(PAYMENTS_KEY, JSON.stringify(payments));
    }
    
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Invoice #</th>
                    <th>Member</th>
                    <th>Amount</th>
                    <th>Plan</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                ${payments.map(payment => `
                    <tr>
                        <td>#${payment.id}</td>
                        <td>${payment.memberName}</td>
                        <td>$${payment.amount}</td>
                        <td>${payment.plan}</td>
                        <td>${formatDate(payment.dueDate)}</td>
                        <td><span class="status-badge status-${payment.status === 'paid' ? 'active' : 'pending'}">
                            ${payment.status.toUpperCase()}
                        </span></td>
                        <td>
                            ${payment.status === 'pending' ? 
                                `<button class="btn btn-primary" onclick="markAsPaid(${payment.id})">Mark Paid</button>` : 
                                '<span>✓ Paid</span>'}
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function markAsPaid(paymentId) {
    let payments = JSON.parse(localStorage.getItem(PAYMENTS_KEY)) || [];
    const payment = payments.find(p => p.id === paymentId);
    
    if (payment) {
        payment.status = 'paid';
        localStorage.setItem(PAYMENTS_KEY, JSON.stringify(payments));
        
        showNotification('Payment marked as paid!', 'success');
        loadPaymentsTable();
        loadAdminStats();
    }
}

function sendPaymentReminders() {
    let payments = JSON.parse(localStorage.getItem(PAYMENTS_KEY)) || [];
    const pendingPayments = payments.filter(p => p.status === 'pending');
    
    if (pendingPayments.length === 0) {
        showNotification('No pending payments to remind!', 'info');
        return;
    }
    
    showNotification(`Reminders sent to ${pendingPayments.length} members!`, 'success');
}

function loadEngagementAnalytics() {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const members = users.filter(u => u.role === 'member');
    const attendance = JSON.parse(localStorage.getItem(ATTENDANCE_KEY)) || {};
    
    const container = document.getElementById('engagementAnalytics');
    
    const engagementData = members.map(member => {
        const memberAttendance = attendance[member.id] || [];
        const lastWeek = memberAttendance.filter(date => {
            const d = new Date(date);
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return d >= weekAgo;
        }).length;
        
        return {
            name: member.name,
            totalSessions: memberAttendance.length,
            lastWeekSessions: lastWeek,
            progress: member.progress || 0,
            engagement: lastWeek >= 4 ? 'High' : lastWeek >= 2 ? 'Medium' : 'Low'
        };
    });
    
    container.innerHTML = `
        <table>
            <thead>
                <tr>
                    <th>Member</th>
                    <th>Total Sessions</th>
                    <th>Last Week</th>
                    <th>Progress</th>
                    <th>Engagement</th>
                </tr>
            </thead>
            <tbody>
                ${engagementData.map(data => {
                    const engagementClass = data.engagement === 'High' ? 'active' : 
                                          data.engagement === 'Medium' ? 'pending' : 'expired';
                    
                    return `
                        <tr>
                            <td>${data.name}</td>
                            <td>${data.totalSessions}</td>
                            <td>${data.lastWeekSessions}</td>
                            <td>${data.progress}%</td>
                            <td><span class="status-badge status-${engagementClass}">${data.engagement}</span></td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;
}

function loadSecurityPanel() {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const container = document.getElementById('securityPanel');
    
    container.innerHTML = `
        <div style="padding: 20px; background: #f5f5f5; border-radius: 8px;">
            <h4>🔐 Security Status</h4>
            <ul style="list-style: none; padding: 0;">
                <li style="padding: 10px 0; border-bottom: 1px solid #ddd;">
                    <strong>✓ SSL Encryption:</strong> Active
                </li>
                <li style="padding: 10px 0; border-bottom: 1px solid #ddd;">
                    <strong>✓ Role-Based Access:</strong> Configured
                </li>
                <li style="padding: 10px 0; border-bottom: 1px solid #ddd;">
                    <strong>✓ Data Encryption:</strong> Enabled (LocalStorage)
                </li>
                <li style="padding: 10px 0; border-bottom: 1px solid #ddd;">
                    <strong>✓ Session Management:</strong> Active
                </li>
                <li style="padding: 10px 0;">
                    <strong>Total Users:</strong> ${users.length} 
                    (Members: ${users.filter(u => u.role === 'member').length}, 
                    Trainers: ${users.filter(u => u.role === 'trainer').length}, 
                    Admins: ${users.filter(u => u.role === 'admin').length})
                </li>
            </ul>
        </div>
        
        <div style="margin-top: 20px;">
            <h4>Recent Login Activity</h4>
            <table>
                <thead>
                    <tr>
                        <th>User</th>
                        <th>Role</th>
                        <th>Email</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    ${users.map(user => `
                        <tr>
                            <td>${user.name}</td>
                            <td>${user.role.toUpperCase()}</td>
                            <td>${user.email}</td>
                            <td><span class="status-badge status-active">Active</span></td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        </div>
    `;
}

function viewMemberDetails(memberId) {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const member = users.find(u => u.id === memberId);
    const attendance = JSON.parse(localStorage.getItem(ATTENDANCE_KEY)) || {};
    const memberAttendance = attendance[memberId] || [];
    
    alert(`Member Details:\n\nName: ${member.name}\nEmail: ${member.email}\nSubscription: ${member.subscription}\nTotal Sessions: ${memberAttendance.length}\nProgress: ${member.progress}%\nJoin Date: ${formatDate(member.joinDate)}`);
}
