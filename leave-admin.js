// Leave approval (Admin)
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
        window.location.href = 'dashboard.html';
        return;
    }

    loadLeaveRequests();
});

function loadLeaveRequests(filter = 'all') {
    const leaves = JSON.parse(localStorage.getItem('leaves') || '[]');
    let filtered = leaves;

    if (filter !== 'all') {
        filtered = leaves.filter(l => l.status === filter);
    }

    const tableBody = document.getElementById('leaveApprovalTable');
    
    if (filtered.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="8" class="px-4 py-8 text-center text-gray-500">No leave requests</td></tr>';
        return;
    }

    tableBody.innerHTML = filtered.reverse().map(leave => `
        <tr class="hover:bg-gray-50">
            <td class="px-4 py-3">${leave.employeeName || leave.employeeId}</td>
            <td class="px-4 py-3 capitalize">${leave.type}</td>
            <td class="px-4 py-3">${leave.fromDate}</td>
            <td class="px-4 py-3">${leave.toDate}</td>
            <td class="px-4 py-3">${leave.days} day(s)</td>
            <td class="px-4 py-3">
                <span class="px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(leave.status)}">
                    ${leave.status}
                </span>
            </td>
            <td class="px-4 py-3">${leave.remarks || '-'}</td>
            <td class="px-4 py-3">
                ${leave.status === 'pending' ? `
                    <button onclick="approveLeave(${leave.id})" 
                        class="text-green-600 hover:underline mr-3">Approve</button>
                    <button onclick="rejectLeave(${leave.id})" 
                        class="text-red-600 hover:underline">Reject</button>
                ` : '-'}
            </td>
        </tr>
    `).join('');
}

function filterLeaves(status) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    loadLeaveRequests(status);
}

function approveLeave(leaveId) {
    const leaves = JSON.parse(localStorage.getItem('leaves') || '[]');
    const leave = leaves.find(l => l.id === leaveId);
    
    if (leave) {
        leave.status = 'approved';
        localStorage.setItem('leaves', JSON.stringify(leaves));
        loadLeaveRequests();
        alert('Leave approved successfully!');
    }
}

function rejectLeave(leaveId) {
    const leaves = JSON.parse(localStorage.getItem('leaves') || '[]');
    const leave = leaves.find(l => l.id === leaveId);
    
    if (leave) {
        leave.status = 'rejected';
        localStorage.setItem('leaves', JSON.stringify(leaves));
        loadLeaveRequests();
        alert('Leave rejected');
    }
}

function getStatusBadge(status) {
    const badges = {
        'pending': 'bg-yellow-100 text-yellow-800',
        'approved': 'bg-green-100 text-green-800',
        'rejected': 'bg-red-100 text-red-800'
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
}


