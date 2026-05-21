const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db'); 
const authRoutes = require('./routes/authRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const leaveRoutes = require('./routes/leaveRoutes'); // <-- Import Leave Routes

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware configurations
app.use(cors());
app.use(express.json());

// Main App API Routes Links
app.use('/api/auth', authRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/leaves', leaveRoutes); // <-- Register Leave Tracker Endpoints

// Base Test Check Route
app.get('/', (req, res) => {
  res.send('Leave Flow Backend is operating correctly!');
});

// Start Server Listener
app.listen(PORT, () => {
  console.log(`Server running safely on port ${PORT}`);
});