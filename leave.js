// Leave management
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    loadLeaveHistory();

    const leaveForm = document.getElementById('leaveForm');
    leaveForm.addEventListener('submit', function(e) {
        e.preventDefault();
        applyForLeave();
    });
});

function applyForLeave() {
    const currentUser = getCurrentUser();
    const leaveType = document.getElementById('leaveType').value;
    const fromDate = document.getElementById('fromDate').value;
    const toDate = document.getElementById('toDate').value;
    const remarks = document.getElementById('remarks').value;

    if (new Date(toDate) < new Date(fromDate)) {
        alert('To date must be after from date');
        return;
    }

    const days = Math.ceil((new Date(toDate) - new Date(fromDate)) / (1000 * 60 * 60 * 24)) + 1;

    let leaves = JSON.parse(localStorage.getItem('leaves') || '[]');
    
    const newLeave = {
        id: Date.now(),
        employeeId: currentUser.employeeId,
        employeeName: currentUser.fullName || currentUser.email,
        type: leaveType,
        fromDate,
        toDate,
        days,
        remarks,
        status: 'pending',
        appliedDate: new Date().toISOString().split('T')[0]
    };

    leaves.push(newLeave);
    localStorage.setItem('leaves', JSON.stringify(leaves));

    alert('Leave request submitted successfully!');
    document.getElementById('leaveForm').reset();
    loadLeaveHistory();
}

function loadLeaveHistory() {
    const currentUser = getCurrentUser();
    const leaves = JSON.parse(localStorage.getItem('leaves') || '[]');
    const userLeaves = leaves.filter(l => l.employeeId === currentUser.employeeId).reverse();

    const tableBody = document.getElementById('leaveTable');
    
    if (userLeaves.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="px-4 py-8 text-center text-gray-500">No leave requests</td></tr>';
        return;
    }

    tableBody.innerHTML = userLeaves.map(leave => `
        <tr class="hover:bg-gray-50">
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
        </tr>
    `).join('');
}

function getStatusBadge(status) {
    const badges = {
        'pending': 'bg-yellow-100 text-yellow-800',
        'approved': 'bg-green-100 text-green-800',
        'rejected': 'bg-red-100 text-red-800'
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
}


