/* ===== MOBILE MENU TOGGLE ===== */
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
}

/* ===== SMOOTH SCROLLING ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            navMenu.classList.remove('active');
        }
    });
});

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

/* ===== THEME TOGGLE ===== */
const themeToggle = document.getElementById('themeToggle');
let isDarkMode = true;

if (themeToggle) {
    themeToggle.addEventListener('click', function() {
        isDarkMode = !isDarkMode;
        if (isDarkMode) {
            document.body.style.background = 'linear-gradient(135deg, #0f172a 0%, #1a2847 100%)';
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        } else {
            document.body.style.background = 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)';
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    });
}

/* ===== FORM VALIDATION ===== */
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const department = document.getElementById('department').value;
        const appointmentDate = document.getElementById('appointmentDate').value;
        const appointmentTime = document.getElementById('appointmentTime').value;

        if (!fullName || !phone || !department || !appointmentDate || !appointmentTime) {
            showToast('Please fill in all fields', 'error');
            return;
        }

        if (phone.length < 10) {
            showToast('Please enter a valid phone number', 'error');
            return;
        }

        const appointmentData = {
            id: generateToken(),
            name: fullName,
            phone: phone,
            department: department,
            date: appointmentDate,
            time: appointmentTime,
            status: 'Booked',
            timestamp: new Date().toISOString()
        };

        saveAppointment(appointmentData);
        showSuccessPopup(appointmentData);
        bookingForm.reset();
    });
}

/* ===== TOKEN GENERATION ===== */
function generateToken() {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const randomLetter = letters.charAt(Math.floor(Math.random() * letters.length));
    const randomNumber = String(Math.floor(Math.random() * 9000) + 1000);
    return randomLetter + '-' + randomNumber;
}

function generateTokenOnly() {
    const token = generateToken();
    const tokenData = {
        id: token,
        name: document.getElementById('fullName').value || 'Guest',
        phone: document.getElementById('phone').value || 'N/A',
        department: document.getElementById('department').value || 'General',
        date: document.getElementById('appointmentDate').value || new Date().toISOString().split('T')[0],
        time: document.getElementById('appointmentTime').value || 'N/A',
        status: 'Token Generated',
        timestamp: new Date().toISOString()
    };
    
    saveAppointment(tokenData);
    showSuccessPopup(tokenData);
    return token;
}

/* ===== LOCALSTORAGE MANAGEMENT ===== */
function saveAppointment(data) {
    SharedData.addAppointment(data);
}

function getAppointments() {
    return SharedData.getAppointments();
}

/* ===== POPUP NOTIFICATION ===== */
function showSuccessPopup(data) {
    const popup = document.getElementById('successPopup');
    const popupMessage = document.getElementById('popupMessage');
    const popupDetails = document.getElementById('popupDetails');

    popupMessage.textContent = 'Your appointment has been confirmed!';
    
    popupDetails.innerHTML = `
        <p><strong>Token Number:</strong> ${data.id}</p>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Department:</strong> ${data.department}</p>
        <p><strong>Date:</strong> ${data.date}</p>
        <p><strong>Time:</strong> ${data.time}</p>
        <p><strong>Estimated Wait:</strong> ${Math.floor(Math.random() * 15) + 5} minutes</p>
    `;

    popup.classList.add('active');
}

function closePopup() {
    const popup = document.getElementById('successPopup');
    popup.classList.remove('active');
}

/* ===== TOAST NOTIFICATION ===== */
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

/* ===== ANIMATED COUNTERS ===== */
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

/* ===== REAL-TIME DASHBOARD UPDATES ===== */
function updateDashboard() {
    const currentTokenEl = document.getElementById('currentToken');
    const nextTokenEl = document.getElementById('nextToken');
    const waitingCountEl = document.getElementById('waitingCount');
    const avgTimeEl = document.getElementById('avgTime');

    if (currentTokenEl) {
        currentTokenEl.textContent = generateToken();
    }
    if (nextTokenEl) {
        nextTokenEl.textContent = generateToken();
    }
    if (waitingCountEl) {
        const waitingCount = Math.floor(Math.random() * 20) + 5;
        waitingCountEl.textContent = waitingCount;
    }
    if (avgTimeEl) {
        const avgTime = Math.floor(Math.random() * 15) + 3;
        avgTimeEl.textContent = avgTime;
    }
}

/* ===== REAL-TIME CLOCK ===== */
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    return `${hours}:${minutes}:${seconds}`;
}

/* ===== INITIALIZE DASHBOARD ===== */
function initializeDashboard() {
    updateDashboard();
    
    setInterval(() => {
        updateDashboard();
    }, 5000);
}

/* ===== INITIALIZE STATISTICS ===== */
function initializeStatistics() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        if (!isNaN(target)) {
            animateCounter(stat, target, 2000);
        }
    });
}

/* ===== INTERSECTION OBSERVER FOR ANIMATIONS ===== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .dashboard-card, .stat-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

/* ===== GENERATE TOKEN BUTTON ===== */
function generateToken() {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const randomLetter = letters.charAt(Math.floor(Math.random() * letters.length));
    const randomNumber = String(Math.floor(Math.random() * 9000) + 1000);
    return randomLetter + '-' + randomNumber;
}

/* ===== INITIALIZE ON PAGE LOAD ===== */
document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    initializeStatistics();
    
    const generateTokenBtn = document.querySelector('button[onclick="generateToken()"]');
    if (generateTokenBtn) {
        generateTokenBtn.addEventListener('click', function(e) {
            e.preventDefault();
            generateTokenOnly();
        });
    }
});

/* ===== SMOOTH SCROLL ON LOAD ===== */
window.addEventListener('load', function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

/* ===== PREVENT FORM SUBMISSION ON ENTER ===== */
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
        if (e.target.closest('form')) {
            e.preventDefault();
        }
    }
});
