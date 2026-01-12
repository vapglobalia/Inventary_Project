// Authentication functions
class AuthManager {
    constructor() {
        this.currentUser = null;
        this.init();
    }

    init() {
        // Check if user is already logged in
        if (api.isAuthenticated()) {
            this.loadUserData();
            this.showDashboard();
        }
    }

    // Login function
    async login(username, password) {
        try {
            showLoading();
            
            // Check if backend is available
            const isBackendAvailable = await api.checkConnection();
            if (!isBackendAvailable) {
                hideLoading();
                showToast('Backend server is not available. Please ensure the backend is running on localhost:8001', 'error');
                return;
            }
            
            const response = await authAPI.login(username, password);
            
            // Store token
            api.setToken(response.access_token);
            
            // Store user data
            this.currentUser = {
                username: username,
                token: response.access_token,
                // Extract role from token (simple approach)
                role: this.extractRoleFromToken(response.access_token)
            };
            localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
            
            hideLoading();
            showToast('Login successful!', 'success');
            this.showDashboard();
            
        } catch (error) {
            console.error('Login error:', error);
            hideLoading();
            
            let errorMessage = 'Login failed. Please check your credentials.';
            if (error.message.includes('Incorrect username or password')) {
                errorMessage = 'Invalid username or password. Please try again.';
            } else if (error.message.includes('timeout')) {
                errorMessage = 'Request timeout. Please check your connection and try again.';
            } else if (error.message.includes('Failed to fetch')) {
                errorMessage = 'Cannot connect to backend. Please ensure the backend server is running.';
            } else if (error.message) {
                errorMessage = error.message;
            }
            
            showToast(errorMessage, 'error');
        }
    }

    // Register function
    async register(userData) {
        try {
            showLoading();
            
            // Check if backend is available
            const isBackendAvailable = await api.checkConnection();
            if (!isBackendAvailable) {
                hideLoading();
                showToast('Backend server is not available. Please ensure the backend is running on localhost:8001', 'error');
                return;
            }
            
            console.log('Registering user:', userData);
            const response = await authAPI.register(userData);
            console.log('Registration response:', response);
            
            hideLoading();
            showToast('Registration successful! Please login.', 'success');
            showLogin();
            
        } catch (error) {
            console.error('Registration error:', error);
            hideLoading();
            
            let errorMessage = 'Registration failed. Please try again.';
            if (error.message.includes('Username already registered')) {
                errorMessage = 'Username already exists. Please choose a different username.';
            } else if (error.message.includes('timeout')) {
                errorMessage = 'Request timeout. Please check your connection and try again.';
            } else if (error.message.includes('Failed to fetch')) {
                errorMessage = 'Cannot connect to backend. Please ensure the backend server is running.';
            } else if (error.message) {
                errorMessage = error.message;
            }
            
            showToast(errorMessage, 'error');
        }
    }

    // Logout function
    logout() {
        try {
            console.log('Logging out user...');
            api.removeToken();
            this.currentUser = null;
            localStorage.removeItem('currentUser');
            showToast('Logged out successfully!', 'info');
            this.showLogin();
        } catch (error) {
            console.error('Logout error:', error);
            // Force logout even if there's an error
            localStorage.clear();
            this.currentUser = null;
            this.showLogin();
        }
    }

    // Load user data from localStorage
    loadUserData() {
        const userData = localStorage.getItem('currentUser');
        if (userData) {
            this.currentUser = JSON.parse(userData);
        }
    }

    // Show dashboard
    showDashboard() {
        document.getElementById('loginSection').style.display = 'none';
        document.getElementById('registerSection').style.display = 'none';
        document.getElementById('dashboardSection').style.display = 'block';
        
        // Fix body overflow for dashboard scrolling
        document.body.style.position = 'static';
        document.body.style.overflow = 'auto';
        document.body.style.height = 'auto';
        
        // Update user info in navbar
        if (this.currentUser) {
            document.getElementById('username').textContent = this.currentUser.username;
            document.getElementById('userRole').textContent = this.currentUser.role;
            
            // Show role-specific dashboard
            const employeeDashboard = document.getElementById('employeeDashboard');
            const accountantDashboard = document.getElementById('accountantDashboard');
            
            if (this.currentUser.role === 'accountant') {
                employeeDashboard.style.display = 'none';
                accountantDashboard.style.display = 'block';
            } else {
                employeeDashboard.style.display = 'block';
                accountantDashboard.style.display = 'none';
            }
        }
        
        // Load products
        loadProducts();
    }

    // Show login form
    showLogin() {
        try {
            document.getElementById('loginSection').style.display = 'flex';
            document.getElementById('registerSection').style.display = 'none';
            document.getElementById('dashboardSection').style.display = 'none';
            
            // Restore body styles for login page
            document.body.style.position = 'fixed';
            document.body.style.overflow = 'hidden';
            document.body.style.top = '0';
            document.body.style.left = '0';
            document.body.style.right = '0';
            document.body.style.bottom = '0';
        } catch (error) {
            console.error('Show login error:', error);
            // Fallback: reload the page
            location.reload();
        }
    }

    // Show register form
    showRegister() {
        try {
            document.getElementById('loginSection').style.display = 'none';
            document.getElementById('registerSection').style.display = 'flex';
            document.getElementById('dashboardSection').style.display = 'none';
            
            // Restore body styles for registration page
            document.body.style.position = 'fixed';
            document.body.style.overflow = 'hidden';
            document.body.style.top = '0';
            document.body.style.left = '0';
            document.body.style.right = '0';
            document.body.style.bottom = '0';
        } catch (error) {
            console.error('Show register error:', error);
            // Fallback: reload the page
            location.reload();
        }
    }

    // Extract role from JWT token (simple approach)
    extractRoleFromToken(token) {
        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            return payload.role || 'employee';
        } catch (error) {
            console.error('Error extracting role from token:', error);
            return 'employee';
        }
    }

    // Check if current user is accountant
    isAccountant() {
        return this.currentUser && this.currentUser.role === 'accountant';
    }

    // Check if current user is employee
    isEmployee() {
        return this.currentUser && this.currentUser.role === 'employee';
    }
}

// Create global auth manager instance
const authManager = new AuthManager();

// Form event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('loginUsername').value;
            const password = document.getElementById('loginPassword').value;
            
            if (!username || !password) {
                showToast('Please fill in all fields', 'error');
                return;
            }
            
            authManager.login(username, password);
        });
    }

    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = document.getElementById('registerUsername').value;
            const password = document.getElementById('registerPassword').value;
            const role = document.getElementById('registerRole').value;
            
            if (!username || !password || !role) {
                showToast('Please fill in all fields', 'error');
                return;
            }
            
            authManager.register({ username, password, role });
        });
    }
});

// Global functions for UI interactions
function showLogin() {
    authManager.showLogin();
}

function showRegister() {
    authManager.showRegister();
}

function logout() {
    try {
        console.log('Global logout called');
        if (confirm('Are you sure you want to logout?')) {
            authManager.logout();
        }
    } catch (error) {
        console.error('Global logout error:', error);
        // Force logout
        localStorage.clear();
        location.reload();
    }
}
