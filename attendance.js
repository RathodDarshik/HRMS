// Attendance management
let currentWeekStart = new Date();
currentWeekStart.setDate(currentWeekStart.getDate() - currentWeekStart.getDay());

document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    loadTodayAttendance();
    loadWeeklyAttendance();
    updateWeekRange();
});

function loadTodayAttendance() {
    const currentUser = getCurrentUser();
    const today = new Date().toISOString().split('T')[0];
    const attendance = JSON.parse(localStorage.getItem('attendance') || '[]');
    const todayRecord = attendance.find(a => a.employeeId === currentUser.employeeId && a.date === today);

    if (todayRecord) {
        document.getElementById('checkInTime').textContent = todayRecord.checkIn || '--:--';
        document.getElementById('checkOutTime').textContent = todayRecord.checkOut || '--:--';
        document.getElementById('checkInBtn').disabled = true;
        if (todayRecord.checkOut) {
            document.getElementById('checkOutBtn').disabled = true;
        } else {
            document.getElementById('checkOutBtn').disabled = false;
        }
    }
}

function checkIn() {
    const currentUser = getCurrentUser();
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toTimeString().split(' ')[0].slice(0, 5);

    let attendance = JSON.parse(localStorage.getItem('attendance') || '[]');
    
    // Remove existing record for today if any
    attendance = attendance.filter(a => !(a.employeeId === currentUser.employeeId && a.date === today));

    attendance.push({
        employeeId: currentUser.employeeId,
        date: today,
        checkIn: now,
        checkOut: null,
        status: 'present'
    });

    localStorage.setItem('attendance', JSON.stringify(attendance));
    loadTodayAttendance();
    alert('Checked in successfully!');
}

function checkOut() {
    const currentUser = getCurrentUser();
    const today = new Date().toISOString().split('T')[0];
    const now = new Date().toTimeString().split(' ')[0].slice(0, 5);

    let attendance = JSON.parse(localStorage.getItem('attendance') || '[]');
    const recordIndex = attendance.findIndex(a => a.employeeId === currentUser.employeeId && a.date === today);

    if (recordIndex !== -1) {
        attendance[recordIndex].checkOut = now;
        localStorage.setItem('attendance', JSON.stringify(attendance));
        loadTodayAttendance();
        alert('Checked out successfully!');
    }
}

function changeWeek(direction) {
    currentWeekStart.setDate(currentWeekStart.getDate() + (direction * 7));
    updateWeekRange();
    loadWeeklyAttendance();
}

function updateWeekRange() {
    const weekEnd = new Date(currentWeekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);
    
    const formatDate = (date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    document.getElementById('weekRange').textContent = `${formatDate(currentWeekStart)} - ${formatDate(weekEnd)}`;
}

function loadWeeklyAttendance() {
    const currentUser = getCurrentUser();
    const tableBody = document.getElementById('attendanceTable');
    
    const weekDays = [];
    for (let i = 0; i < 7; i++) {
        const date = new Date(currentWeekStart);
        date.setDate(date.getDate() + i);
        weekDays.push(date.toISOString().split('T')[0]);
    }

    const attendance = JSON.parse(localStorage.getItem('attendance') || '[]');
    
    tableBody.innerHTML = weekDays.map(date => {
        const record = attendance.find(a => a.employeeId === currentUser.employeeId && a.date === date);
        const dateObj = new Date(date);
        const dayName = dateObj.toLocaleDateString('en-US', { weekday: 'short' });
        const dayNum = dateObj.getDate();
        
        return `
            <tr class="hover:bg-gray-50">
                <td class="px-4 py-3">${dayName}, ${dayNum}</td>
                <td class="px-4 py-3">${record?.checkIn || '--:--'}</td>
                <td class="px-4 py-3">${record?.checkOut || '--:--'}</td>
                <td class="px-4 py-3">
                    <span class="px-2 py-1 rounded-full text-xs font-semibold ${getStatusBadge(record?.status)}">
                        ${record?.status || 'Absent'}
                    </span>
                </td>
            </tr>
        `;
    }).join('');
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


