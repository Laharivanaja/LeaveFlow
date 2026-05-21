const db = require('../config/db');

// 1. Submit a New Leave Application
exports.applyLeave = (req, res) => {
  const userId = req.user.id;
  const { startDate, endDate, reason } = req.body;

  // Basic Frontend/Backend Data Validation
  if (!startDate || !endDate || !reason) {
    return res.status(400).json({ error: 'Please specify start date, end date, and reason.' });
  }

  // Prevent historical applications
  const todayStr = new Date().toISOString().split('T')[0];
  if (startDate < todayStr) {
    return res.status(400).json({ error: 'Cannot apply for leave on historical past dates.' });
  }

  if (endDate < startDate) {
    return res.status(400).json({ error: 'End date cannot fall before your start date.' });
  }

  // Business Rule: Check for overlapping approved or pending requests
  const overlapQuery = `
    SELECT * FROM leave_requests 
    WHERE user_id = ? 
    AND status != 'Rejected'
    AND (? <= end_date AND ? >= start_date)
  `;

  db.get(overlapQuery, [userId, startDate, endDate], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Database verification failure during overlap scan.' });
    }
    if (row) {
      return res.status(400).json({ 
        error: `You already have an active leave entry (${row.status}) overlapping this timeline.` 
      });
    }

    // Insert request if validations pass
    const insertQuery = `
      INSERT INTO leave_requests (user_id, start_date, end_date, reason, status) 
      VALUES (?, ?, ?, ?, 'Pending')
    `;
    
    db.run(insertQuery, [userId, startDate, endDate, reason], function (err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to record leave submission details.' });
      }
      res.status(201).json({ 
        message: 'Leave application submitted successfully!', 
        leaveId: this.lastID 
      });
    });
  });
};

// 2. Approve or Reject a Leave Application (Managers & Admins only)
exports.updateLeaveStatus = (req, res) => {
  const leaveId = req.params.id;
  const { status } = req.body; // Expects 'Approved' or 'Rejected'

  if (!['Approved', 'Rejected'].includes(status)) {
    return res.status(400).json({ error: 'Invalid update status. Choose Approved or Rejected.' });
  }

  // Verify the leave item exists first
  const findQuery = `SELECT * FROM leave_requests WHERE id = ?`;
  db.get(findQuery, [leaveId], (err, leaveItem) => {
    if (err) return res.status(500).json({ error: 'Database tracking error.' });
    if (!leaveItem) return res.status(404).json({ error: 'Leave request record not found.' });

    // Update status mapping
    const updateQuery = `UPDATE leave_requests SET status = ? WHERE id = ?`;
    db.run(updateQuery, [status, leaveId], function (err) {
      if (err) return res.status(500).json({ error: 'Failed to update leave request execution status.' });
      
      res.status(200).json({ message: `Leave request has been successfully ${status.toLowerCase()}!` });
    });
  });
};

// 3. Fetch Leave History (Employees see theirs; Managers/Admins see all)
exports.getAllLeaves = (req, res) => {
  let query = `
    SELECT leave_requests.*, users.name, users.role, users.email 
    FROM leave_requests 
    JOIN users ON leave_requests.user_id = users.id
  `;
  let params = [];

  // Enforce role visibility constraints
  if (req.user.role === 'Employee') {
    query += ` WHERE leave_requests.user_id = ?`;
    params.push(req.user.id);
  }

  query += ` ORDER BY leave_requests.start_date DESC`;

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to load leave logs portfolio.' });
    }
    res.status(200).json({ leaves: rows });
  });
};