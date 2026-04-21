const jwt = require('jsonwebtoken');

// Middleware to verify JWT token
const protect = async (req, res, next) => {
    let token;
    
    // Check for token in Authorization header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            
            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Add user info to request
            req.userId = decoded.userId;
            req.userEmail = decoded.email;
            req.userRole = decoded.role || 'user';
            
            next();
        } catch (error) {
            console.error('Token verification failed:', error);
            res.status(401).json({
                success: false,
                message: 'Not authorized, token failed'
            });
        }
    }
    
    if (!token) {
        res.status(401).json({
            success: false,
            message: 'Not authorized, no token provided'
        });
    }
};

// Middleware for admin-only routes
const adminOnly = (req, res, next) => {
    if (req.userRole !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Access denied. Admin privileges required.'
        });
    }
    next();
};

// Optional: For guest users (no token required)
const optionalAuth = async (req, res, next) => {
    let token;
    
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.userId = decoded.userId;
            req.userEmail = decoded.email;
            req.userRole = decoded.role || 'user';
            req.isAuthenticated = true;
        } catch (error) {
            req.isAuthenticated = false;
        }
    } else {
        req.isAuthenticated = false;
    }
    next();
};

module.exports = { protect, adminOnly, optionalAuth };