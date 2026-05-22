/* ===== UNIFIED NAVIGATION SYSTEM ===== */

// Detect current page
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('admin')) {
        return 'admin';
    }
    return 'main';
}

// Add navigation bar to both pages
function initializeNavigation() {
    const currentPage = getCurrentPage();
    const navHTML = `
        <nav class="unified-navbar">
            <div class="nav-container">
                <div class="nav-logo">
                    <i class="fas fa-layer-group"></i>
                    <span>QueueFlow</span>
                </div>
                <div class="nav-menu" id="navMenu">
                    <a href="index.html" class="nav-link ${currentPage === 'main' ? 'active' : ''}">
                        <i class="fas fa-home"></i> Main Site
                    </a>
                    <a href="admin.html" class="nav-link ${currentPage === 'admin' ? 'active' : ''}">
                        <i class="fas fa-chart-line"></i> Admin Panel
                    </a>
                    <a href="#" class="nav-link" onclick="toggleTheme(); return false;">
                        <i class="fas fa-moon" id="themeIcon"></i>
                    </a>
                </div>
                <div class="hamburger" id="hamburger">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </nav>
    `;

    // Insert navigation at the top
    const body = document.body;
    body.insertAdjacentHTML('afterbegin', navHTML);

    // Initialize hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });

    // Load theme preference
    loadTheme();
}

// Theme toggle
function toggleTheme() {
    const isDark = document.body.getAttribute('data-theme') === 'dark' || !document.body.getAttribute('data-theme');
    
    if (isDark) {
        document.body.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        document.getElementById('themeIcon').classList.remove('fa-moon');
        document.getElementById('themeIcon').classList.add('fa-sun');
    } else {
        document.body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        document.getElementById('themeIcon').classList.remove('fa-sun');
        document.getElementById('themeIcon').classList.add('fa-moon');
    }
}

// Load theme from localStorage
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.setAttribute('data-theme', savedTheme);
    
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        if (savedTheme === 'light') {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeNavigation);
