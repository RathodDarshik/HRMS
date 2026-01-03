// Dashboard functionality
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    // Display user info
    document.getElementById('userName').textContent = currentUser.email;
    document.getElementById('userRole').textContent = currentUser.role === 'admin' ? '(Admin)' : '(Employee)';

    if (currentUser.role === 'admin') {
        document.getElementById('adminDashboard').classList.remove('hidden');
        loadAdminStats();
    } else {
        document.getElementById('employeeDashboard').classList.remove('hidden');
        loadRecentActivity();
    }
});

function loadAdminStats() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const employees = users.filter(u => u.role === 'employee');
    document.getElementById('totalEmployees').textContent = employees.length;

    const leaves = JSON.parse(localStorage.getItem('leaves') || '[]');
    const pending = leaves.filter(l => l.status === 'pending');
    document.getElementById('pendingLeaves').textContent = pending.length;

    const today = new Date().toISOString().split('T')[0];
    const attendance = JSON.parse(localStorage.getItem('attendance') || '[]');
    const present = attendance.filter(a => a.date === today && a.status === 'present');
    document.getElementById('presentToday').textContent = present.length;
}

function loadRecentActivity() {
    const currentUser = getCurrentUser();
    const activityDiv = document.getElementById('recentActivity');
    
    const leaves = JSON.parse(localStorage.getItem('leaves') || '[]');
    const userLeaves = leaves.filter(l => l.employeeId === currentUser.employeeId).slice(0, 3);
    
    if (userLeaves.length === 0) {
        activityDiv.innerHTML = '<p class="text-gray-500">No recent activity</p>';
        return;
    }

    activityDiv.innerHTML = userLeaves.map(leave => `
        <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <div>
                <p class="font-medium">Leave Request - ${leave.type}</p>
                <p class="text-sm text-gray-600">${leave.fromDate} to ${leave.toDate}</p>
            </div>
            <span class="px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(leave.status)}">
                ${leave.status}
            </span>
        </div>
    `).join('');
}

function getStatusColor(status) {
    const colors = {
        'pending': 'bg-yellow-100 text-yellow-800',
        'approved': 'bg-green-100 text-green-800',
        'rejected': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
}


