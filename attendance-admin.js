// Attendance management (Admin)
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getCurrentUser();
    if (!currentUser || currentUser.role !== 'admin') {
        window.location.href = 'dashboard.html';
        return;
    }

    loadEmployees();
    loadAttendance();
});

function loadEmployees() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const employees = users.filter(u => u.role === 'employee');
    
    const select = document.getElementById('selectEmployee');
    select.innerHTML = '<option value="">All Employees</option>' + 
        employees.map(emp => `<option value="${emp.employeeId}">${emp.fullName || emp.email}</option>`).join('');
}

function filterAttendance() {
    loadAttendance();
}

function loadAttendance() {
    const employeeId = document.getElementById('selectEmployee').value;
    const fromDate = document.getElementById('fromDate').value;
    const toDate = document.getElementById('toDate').value;

    let attendance = JSON.parse(localStorage.getItem('attendance') || '[]');
    
    if (employeeId) {
        attendance = attendance.filter(a => a.employeeId === employeeId);
    }
    
    if (fromDate) {
        attendance = attendance.filter(a => a.date >= fromDate);
    }
    
    if (toDate) {
        attendance = attendance.filter(a => a.date <= toDate);
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    const tableBody = document.getElementById('attendanceAdminTable');
    
    if (attendance.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" class="px-4 py-8 text-center text-gray-500">No attendance records</td></tr>';
        return;
    }

    tableBody.innerHTML = attendance.reverse().map(record => {
        const user = users.find(u => u.employeeId === record.employeeId);
        const userName = user ? (user.fullName || user.email) : record.employeeId;
        
        return `
            <tr class="hover:bg-gray-50">
                <td class="px-4 py-3">${userName}</td>
                <td class="px-4 py-3">${record.date}</td>
                <td class="px-4 py-3">${record.checkIn || '--:--'}</td>
                <td class="px-4 py-3">${record.checkOut || '--:--'}</td>
                <td class="px-4 py-3">
                    <span class="px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(record.status)}">
                        ${record.status || 'Absent'}
                    </span>
                </td>
                <td class="px-4 py-3">
                    <button onclick="editAttendanceStatus('${record.employeeId}', '${record.date}')" 
                        class="text-[#647FBC] hover:underline">Edit</button>
                </td>
            </tr>
        `;
    }).join('');
}

function editAttendanceStatus(employeeId, date) {
    const newStatus = prompt('Enter new status (present, absent, half-day, leave):');
    if (!newStatus) return;

    let attendance = JSON.parse(localStorage.getItem('attendance') || '[]');
    const index = attendance.findIndex(a => a.employeeId === employeeId && a.date === date);
    
    if (index !== -1) {
        attendance[index].status = newStatus.toLowerCase();
        localStorage.setItem('attendance', JSON.stringify(attendance));
        loadAttendance();
        alert('Attendance status updated!');
    }
}

function getStatusBadge(status) {
    const badges = {
        'present': 'bg-green-100 text-green-800',
        'absent': 'bg-red-100 text-red-800',
        'half-day': 'bg-yellow-100 text-yellow-800',
        'leave': 'bg-blue-100 text-blue-800'
    };
    return badges[status] || 'bg-gray-100 text-gray-800';
}


