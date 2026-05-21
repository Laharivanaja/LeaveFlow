const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const { authenticateToken } = require('../middleware/authMiddleware');

// Secure all attendance tracking routes with our auth middleware
router.post('/checkin', authenticateToken, attendanceController.checkIn);
router.post('/checkout', authenticateToken, attendanceController.checkOut);
router.get('/', authenticateToken, attendanceController.getAttendanceRecords);

module.exports = router;