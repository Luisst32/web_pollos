/**
 * Injects the Navbar into the DOM and handles authentication state.
 */
document.addEventListener('DOMContentLoaded', () => {
    const navbarContainer = document.getElementById('navbar-container');
    if (!navbarContainer) return;

    const token = localStorage.getItem('token');
    const isLoggedIn = !!token;

    const navHtml = `
        <nav class="navbar">
            <a href="/" class="navbar-brand">Pollos</a>
            <div class="navbar-links">
                ${isLoggedIn ? `
                    <a href="/dashboard" class="nav-link">Dashboard</a>
                    <button onclick="logout()" class="btn btn-ghost">Logout</button>
                ` : `
                    <a href="/login" class="nav-link">Login</a>
                    <a href="/register" class="btn btn-primary">Get Started</a>
                `}
            </div>
        </nav>
    `;

    navbarContainer.innerHTML = navHtml;

    // Highlight active link
    const currentPath = window.location.pathname;
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });
});
