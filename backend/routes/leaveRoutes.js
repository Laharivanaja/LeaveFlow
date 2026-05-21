const express = require('express');
const router = express.Router();
const leaveController = require('../controllers/leaveController');
const { authenticateToken, authorizeRoles } = require('../middleware/authMiddleware');

// 1. Employee submits a leave request or checks their history
router.post('/', authenticateToken, leaveController.applyLeave);
router.get('/', authenticateToken, leaveController.getAllLeaves);

// 2. Manager or Admin approves or rejects a specific leave item
router.put('/:id', authenticateToken, authorizeRoles('Manager', 'Admin'), leaveController.updateLeaveStatus);

module.exports = router;