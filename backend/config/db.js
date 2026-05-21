const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// This places the database file directly inside your main backend folder
const dbPath = path.resolve(__dirname, '../database.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening SQLite database:', err.message);
  } else {
    console.log('Connected to the SQLite database successfully.');
    initializeTables();
  }
});

function initializeTables() {
  db.serialize(() => {
    // 1. Users table (Admin, Manager, Employee)
    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        role TEXT CHECK(role IN ('Employee', 'Manager', 'Admin')) NOT NULL
      )
    `);

    // 2. Attendance table
    db.run(`
      CREATE TABLE IF NOT EXISTS attendance (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        date TEXT NOT NULL,
        check_in TEXT NOT NULL,
        check_out TEXT,
        status TEXT CHECK(status IN ('Present', 'Absent', 'Half-Day')) DEFAULT 'Present',
        UNIQUE(user_id, date),
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);

    // 3. Leave Requests table
    db.run(`
      CREATE TABLE IF NOT EXISTS leave_requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        start_date TEXT NOT NULL,
        end_date TEXT NOT NULL,
        reason TEXT NOT NULL,
        status TEXT CHECK(status IN ('Pending', 'Approved', 'Rejected')) DEFAULT 'Pending',
        FOREIGN KEY (user_id) REFERENCES users(id)
      )
    `);
  });
}

module.exports = db;