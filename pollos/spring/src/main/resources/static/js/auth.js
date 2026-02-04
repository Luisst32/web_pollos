const API_URL = 'http://localhost:8080/auth';

async function login(event) {
    event.preventDefault();
    const username = event.target.username.value;
    const password = event.target.password.value;
    const errorElement = document.getElementById('error');

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('token', data.token);
            window.location.href = '/dashboard';
        } else {
            errorElement.textContent = 'Invalid credentials';
        }
    } catch (error) {
        console.error('Error:', error);
        errorElement.textContent = 'Login failed';
    }
}

async function register(event) {
    event.preventDefault();
    const username = event.target.username.value;
    const password = event.target.password.value;
    const email = event.target.email.value;
    const errorElement = document.getElementById('error');

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, email, role: 'USER' })
        });

        if (response.ok) {
            const data = await response.json();
            localStorage.setItem('token', data.token);
            window.location.href = '/dashboard';
        } else {
            errorElement.textContent = 'Registration failed';
        }
    } catch (error) {
        console.error('Error:', error);
        errorElement.textContent = 'Registration failed';
    }
}

function logout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
}

function checkAuth() {
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = '/login';
    }
}

function redirectIfAuthenticated() {
    const token = localStorage.getItem('token');
    if (token) {
        window.location.href = '/dashboard';
    }
}
