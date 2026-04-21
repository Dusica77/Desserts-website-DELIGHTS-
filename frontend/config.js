// config.js
// Automatically use the correct backend URL
const API_BASE_URL = 'https://desserts-website-delights.onrender.com/api';

// For local development, you can check hostname
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    // Use local backend when developing locally
    // API_BASE_URL = 'http://localhost:5000/api';  // Uncomment if needed
}

window.API_BASE_URL = API_BASE_URL;
console.log('Backend API URL:', API_BASE_URL);