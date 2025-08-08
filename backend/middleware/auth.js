const jwt = require('jsonwebtoken');
const User = require('../models/User');

module.exports = {
  authMiddleware: async (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(401).json({ msg: 'No token' });
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(payload.id).select('-passwordHash');
      next();
    } catch (err) {
      res.status(401).json({ msg: 'Token invalid' });
    }
  },
  adminMiddleware: async (req, res, next) => {
    if (!req.user) return res.status(401).json({ msg: 'Not authenticated' });
    if (!req.user.isAdmin) return res.status(403).json({ msg: 'Admin required' });
    next();
  }
};
