const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcryptjs');

// Locate the local SQLite database file instance
const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

async function seedDatabase() {
  console.log('Beginning database seed sequence...');
  
  // Generate unified master password hash ('password123')
  const hashedPassword = await bcrypt.hash('password123', 10);

  db.serialize(() => {
    // 1. Insert Standard Employee Account
    db.run(
      `INSERT OR IGNORE INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
      ['Lahari Prasanna', 'lahari@company.com', hashedPassword, 'Employee'],
      function (err) {
        if (err) console.error('Error seeding Employee:', err.message);
        else console.log('✅ Test Employee Account verified: lahari@company.com');
      }
    );

    // 2. Insert Manager Evaluations Account
    db.run(
      `INSERT OR IGNORE INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
      ['Manager User', 'manager@company.com', hashedPassword, 'Manager'],
      function (err) {
        if (err) console.error('Error seeding Manager:', err.message);
        else console.log('✅ Test Manager Account verified: manager@company.com');
      }
    );

    // 3. Insert Master Admin Account
    db.run(
      `INSERT OR IGNORE INTO users (name, email, password, role) VALUES (?, ?, ?, ?)`,
      ['Admin Control', 'admin@company.com', hashedPassword, 'Admin'],
      function (err) {
        if (err) console.error('Error seeding Admin:', err.message);
        else console.log('✅ Test Admin Account verified: admin@company.com');
      }
    );

    // Gracefully shut down the database process connection stream after seeding complete
    db.close((err) => {
      if (err) {
        console.error('Error closing database connection:', err.message);
      } else {
        console.log('🎉 Seeding operations completed successfully. Database connection closed safely.');
      }
    });
  });
}

seedDatabase();