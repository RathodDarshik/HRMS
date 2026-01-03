// Common application functionality
function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = getCurrentUser();
    if (!currentUser && !window.location.pathname.includes('index.html') && !window.location.pathname.includes('signup.html')) {
        window.location.href = 'index.html';
    }
});


