// Authentication functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize localStorage with default data if empty
    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([]));
    }
    if (!localStorage.getItem('currentUser')) {
        localStorage.setItem('currentUser', JSON.stringify(null));
    }

    // Sign Up Form
    const signUpForm = document.getElementById('signUpForm');
    if (signUpForm) {
        signUpForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const employeeId = document.getElementById('employeeId').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value;

            if (password.length < 6) {
                showError('Password must be at least 6 characters long');
                return;
            }

            const users = JSON.parse(localStorage.getItem('users') || '[]');
            
            // Check if email or employee ID already exists
            if (users.some(u => u.email === email || u.employeeId === employeeId)) {
                showError('Email or Employee ID already exists');
                return;
            }

            const newUser = {
                employeeId,
                email,
                password, // In production, this should be hashed
                role,
                fullName: '',
                phone: '',
                address: '',
                department: '',
                position: '',
                joinDate: new Date().toISOString().split('T')[0],
                salary: 0
            };

            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));
            
            alert('Account created successfully! Please sign in.');
            window.location.href = 'index.html';
        });
    }

    // Sign In Form
    const signInForm = document.getElementById('signInForm');
    if (signInForm) {
        signInForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                localStorage.setItem('currentUser', JSON.stringify(user));
                window.location.href = 'dashboard.html';
            } else {
                showError('Invalid email or password');
            }
        });
    }
});

function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.classList.remove('hidden');
        setTimeout(() => {
            errorDiv.classList.add('hidden');
        }, 5000);
    }
}


