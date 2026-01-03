// Profile management
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    loadProfile();
});

function loadProfile() {
    const currentUser = getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.employeeId === currentUser.employeeId) || currentUser;

    // Set avatar initials
    const name = user.fullName || user.email.split('@')[0];
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    document.getElementById('profileAvatar').textContent = initials;

    // Populate form fields
    document.getElementById('employeeId').value = user.employeeId || '';
    document.getElementById('email').value = user.email || '';
    document.getElementById('fullName').value = user.fullName || '';
    document.getElementById('phone').value = user.phone || '';
    document.getElementById('address').value = user.address || '';
    document.getElementById('department').value = user.department || '';
    document.getElementById('position').value = user.position || '';
    document.getElementById('joinDate').value = user.joinDate || '';
    document.getElementById('salary').value = user.salary || '0';

    // Profile picture upload
    document.getElementById('profilePicture').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('profileAvatar').style.backgroundImage = `url(${e.target.result})`;
                document.getElementById('profileAvatar').style.backgroundSize = 'cover';
            };
            reader.readAsDataURL(file);
        }
    });
}

function saveProfile() {
    const currentUser = getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.employeeId === currentUser.employeeId);

    if (userIndex === -1) return;

    // Update user data
    users[userIndex].fullName = document.getElementById('fullName').value;
    users[userIndex].phone = document.getElementById('phone').value;
    users[userIndex].address = document.getElementById('address').value;

    // If admin, allow editing all fields
    if (currentUser.role === 'admin') {
        users[userIndex].department = document.getElementById('department').value;
        users[userIndex].position = document.getElementById('position').value;
        users[userIndex].joinDate = document.getElementById('joinDate').value;
        users[userIndex].salary = parseFloat(document.getElementById('salary').value);
    }

    localStorage.setItem('users', JSON.stringify(users));
    
    // Update current user
    const updatedUser = users[userIndex];
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));

    alert('Profile updated successfully!');
}


