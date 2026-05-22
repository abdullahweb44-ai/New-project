/* ===== SHARED DATA MANAGEMENT ===== */

// Unified data storage for both main site and admin panel
const SharedData = {
    // Get all appointments
    getAppointments: function() {
        return JSON.parse(localStorage.getItem('appointments')) || [];
    },

    // Add new appointment
    addAppointment: function(appointment) {
        let appointments = this.getAppointments();
        appointment.id = appointment.id || this.generateToken();
        appointment.timestamp = new Date().toISOString();
        appointments.push(appointment);
        localStorage.setItem('appointments', JSON.stringify(appointments));
        return appointment;
    },

    // Update appointment
    updateAppointment: function(id, updates) {
        let appointments = this.getAppointments();
        const index = appointments.findIndex(a => a.id === id);
        if (index !== -1) {
            appointments[index] = { ...appointments[index], ...updates };
            localStorage.setItem('appointments', JSON.stringify(appointments));
            return appointments[index];
        }
        return null;
    },

    // Delete appointment
    deleteAppointment: function(id) {
        let appointments = this.getAppointments();
        appointments = appointments.filter(a => a.id !== id);
        localStorage.setItem('appointments', JSON.stringify(appointments));
        return true;
    },

    // Get appointments by status
    getAppointmentsByStatus: function(status) {
        return this.getAppointments().filter(a => a.status === status);
    },

    // Get appointments by department
    getAppointmentsByDepartment: function(department) {
        return this.getAppointments().filter(a => a.department === department);
    },

    // Get statistics
    getStatistics: function() {
        const appointments = this.getAppointments();
        const completed = appointments.filter(a => a.status === 'Completed').length;
        const waiting = appointments.filter(a => a.status === 'Waiting').length;
        const serving = appointments.filter(a => a.status === 'Serving').length;

        return {
            total: appointments.length,
            completed: completed,
            waiting: waiting,
            serving: serving,
            completionRate: appointments.length > 0 ? Math.round((completed / appointments.length) * 100) : 0
        };
    },

    // Get department statistics
    getDepartmentStats: function() {
        const appointments = this.getAppointments();
        const departments = {};

        appointments.forEach(apt => {
            if (!departments[apt.department]) {
                departments[apt.department] = {
                    name: apt.department,
                    total: 0,
                    completed: 0,
                    waiting: 0,
                    serving: 0
                };
            }
            departments[apt.department].total++;
            if (apt.status === 'Completed') departments[apt.department].completed++;
            if (apt.status === 'Waiting') departments[apt.department].waiting++;
            if (apt.status === 'Serving') departments[apt.department].serving++;
        });

        return Object.values(departments);
    },

    // Generate token
    generateToken: function() {
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const randomLetter = letters.charAt(Math.floor(Math.random() * letters.length));
        const randomNumber = String(Math.floor(Math.random() * 9000) + 1000);
        return randomLetter + '-' + randomNumber;
    },

    // Get average wait time
    getAverageWaitTime: function() {
        const appointments = this.getAppointments();
        if (appointments.length === 0) return 0;
        
        const waitTimes = appointments
            .filter(a => a.waitTime)
            .map(a => parseInt(a.waitTime));
        
        if (waitTimes.length === 0) return Math.floor(Math.random() * 15) + 3;
        
        const sum = waitTimes.reduce((a, b) => a + b, 0);
        return Math.round(sum / waitTimes.length);
    },

    // Get current queue count
    getCurrentQueueCount: function() {
        return this.getAppointmentsByStatus('Waiting').length;
    },

    // Clear all data
    clearAllData: function() {
        localStorage.removeItem('appointments');
        return true;
    },

    // Export data
    exportData: function() {
        return {
            appointments: this.getAppointments(),
            statistics: this.getStatistics(),
            departmentStats: this.getDepartmentStats(),
            exportDate: new Date().toISOString()
        };
    },

    // Import data
    importData: function(data) {
        if (data.appointments && Array.isArray(data.appointments)) {
            localStorage.setItem('appointments', JSON.stringify(data.appointments));
            return true;
        }
        return false;
    }
};

// Make SharedData globally available
window.SharedData = SharedData;
