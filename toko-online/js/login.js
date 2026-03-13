// login.js
const ADMIN_PASSWORD = 'admin123'; // Change this to a secure password

document.getElementById('login-form').addEventListener('submit', (event) => {
    event.preventDefault();
    const password = document.getElementById('admin-password').value;
    if (password === ADMIN_PASSWORD) {
        localStorage.setItem('adminLoggedIn', 'true');
        window.location.href = 'admin.html';
    } else {
        alert('Invalid password');
    }
});