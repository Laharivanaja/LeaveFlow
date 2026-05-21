const db = require('../config/db');

// Handle daily Employee check-in
exports.checkIn = (req, res) => {
  const userId = req.user.id; // Pulled dynamically from our verification token
  const today = new Date().toISOString().split('T')[0]; // Format: YYYY-MM-DD
  const currentTime = new Date().toLocaleTimeString('en-US', { hour12: false }); // Format: HH:MM:SS

  // 1. Verify if this employee already checked in today
  const checkQuery = `SELECT * FROM attendance WHERE user_id = ? AND date = ?`;
  
  db.get(checkQuery, [userId, today], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Database verification failure.' });
    }
    if (row) {
      return res.status(400).json({ error: 'You have already checked in for today.' });
    }

    // 2. If no check-in exists, log a new attendance row
    const insertQuery = `INSERT INTO attendance (user_id, date, check_in, status) VALUES (?, ?, ?, 'Present')`;
    
    db.run(insertQuery, [userId, today, currentTime], function (err) {
      if (err) {
        return res.status(500).json({ error: 'Failed to record check-in details.' });
      }
      res.status(201).json({ 
        message: 'Check-in recorded successfully!', 
        recordId: this.lastID,
        date: today,
        time: currentTime 
      });
    });
  });
};

// Handle daily Employee check-out
exports.checkOut = (req, res) => {
  const userId = req.user.id;
  const today = new Date().toISOString().split('T')[0];
  const currentTime = new Date().toLocaleTimeString('en-US', { hour12: false });

  // Update the row for today ONLY if a checkout hasn't already been recorded
  const updateQuery = `
    UPDATE attendance 
    SET check_out = ? 
    WHERE user_id = ? AND date = ? AND check_out IS NULL
  `;
  
  db.run(updateQuery, [currentTime, userId, today], function (err) {
    if (err) {
      return res.status(500).json({ error: 'Database check-out execution failed.' });
    }
    
    // If no row was changed, it means they didn't check in today, or already checked out
    if (this.changes === 0) {
      return res.status(400).json({ 
        error: 'Cannot check-out: Either you have not checked in today, or you have already checked out.' 
      });
    }
    
    res.status(200).json({ 
      message: 'Check-out recorded successfully!', 
      time: currentTime 
    });
  });
};

// Fetch full attendance logging history (Admins/Managers can see all; Employees see their own)
exports.getAttendanceRecords = (req, res) => {
  let query = `
    SELECT attendance.*, users.name, users.role 
    FROM attendance 
    JOIN users ON attendance.user_id = users.id
  `;
  let params = [];

  // Security layer: Employees can only view their own records
  if (req.user.role === 'Employee') {
    query += ` WHERE attendance.user_id = ?`;
    params.push(req.user.id);
  }
  
  query += ` ORDER BY attendance.date DESC`;

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to pull attendance historical matrix.' });
    }
    res.status(200).json({ records: rows });
  });
};