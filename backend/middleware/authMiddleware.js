const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'secret_key_for_token_generation';

// Verifies that the incoming request contains a valid login session token
exports.authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Splits 'Bearer <TOKEN>'

  if (!token) {
    return res.status(401).json({ error: 'Access denied. Please log in first.' });
  }

  jwt.verify(token, JWT_SECRET, (err, decodedUser) => {
    if (err) {
      return res.status(403).json({ error: 'Your session has expired. Please log in again.' });
    }
    
    // Inject user identity details ({ id, role }) into the request pipeline
    req.user = decodedUser; 
    next();
  });
};

// Protects sensitive routes by cross-checking a user's authorized role configuration
exports.authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Access denied. You do not have permission for this action.' });
    }
    next();
  };
};