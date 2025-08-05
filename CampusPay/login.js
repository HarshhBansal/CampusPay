
const users = [
    { email: 'admin@campuspay.com', password: 'admin123', role: 'admin' },
    { email: 'student@campuspay.com', password: 'student123', role: 'student' }
];

document.getElementById('authForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;
    const user = users.find(u => u.email === email && u.password === password && u.role === role);
    if (user) {
        localStorage.setItem('role', user.role);
        window.location.href = user.role === 'admin' ? 'admin.html' : 'student.html';
    } else {
        alert('Invalid credentials');
    }
});
