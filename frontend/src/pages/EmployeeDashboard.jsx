import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const EmployeeDashboard = () => {
  const { user, logout, token } = useAuth();
  const [attendanceMsg, setAttendanceMsg] = useState('');
  const [leaveMsg, setLeaveMsg] = useState('');
  const [leaveError, setLeaveError] = useState('');
  
  // Form States for Leave Request
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');

  // Setup Axios Header Defaults for Protected Endpoints
  const config = {
    headers: { Authorization: `Bearer ${token}` }
  };

  // 1. Handle Check-In Action
  const handleCheckIn = async () => {
    setAttendanceMsg('');
    try {
      const response = await axios.post('http://localhost:5000/api/attendance/checkin', {}, config);
      setAttendanceMsg(`✅ ${response.data.message} at ${response.data.time}`);
    } catch (err) {
      setAttendanceMsg(`❌ ${err.response?.data?.error || 'Check-in processing failed.'}`);
    }
  };

  // 2. Handle Check-Out Action
  const handleCheckOut = async () => {
    setAttendanceMsg('');
    try {
      const response = await axios.post('http://localhost:5000/api/attendance/checkout', {}, config);
      setAttendanceMsg(`✅ ${response.data.message} at ${response.data.time}`);
    } catch (err) {
      setAttendanceMsg(`❌ ${err.response?.data?.error || 'Check-out processing failed.'}`);
    }
  };

  // 3. Handle Submit Leave Form Action
  const handleLeaveSubmit = async (e) => {
    e.preventDefault();
    setLeaveMsg('');
    setLeaveError('');

    try {
      const response = await axios.post('http://localhost:5000/api/leaves', {
        startDate,
        endDate,
        reason
      }, config);

      setLeaveMsg(`🎉 ${response.data.message}`);
      // Clear inputs on successful submission
      setStartDate('');
      setEndDate('');
      setReason('');
    } catch (err) {
      setLeaveError(err.response?.data?.error || 'Failed to submit leave request.');
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh', padding: '20px' }}>
      {/* Top Navbar Section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '15px 30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0, color: '#1f2937' }}>LeaveFlow Hub</h2>
          <span style={{ color: '#6b7280', fontSize: '14px' }}>Welcome back, <strong>{user?.name}</strong> ({user?.role})</span>
        </div>
        <button onClick={logout} style={{ padding: '8px 16px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
          Sign Out
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Left Card: Attendance Punch Action Block */}
        <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0, color: '#374151', borderBottom: '2px solid #f3f4f6', paddingBottom: '10px' }}>🕒 Daily Attendance Logger</h3>
          <p style={{ color: '#6b7280', fontSize: '15px' }}>Log your standard daily shift timing coordinates below. The system restricts double check-ins.</p>
          
          <div style={{ display: 'flex', gap: '16px', margin: '24px 0' }}>
            <button onClick={handleCheckIn} style={{ flex: 1, padding: '14px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
              Punch Check-In
            </button>
            <button onClick={handleCheckOut} style={{ flex: 1, padding: '14px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>
              Punch Check-Out
            </button>
          </div>

          {attendanceMsg && (
            <div style={{ padding: '12px', borderRadius: '6px', backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', fontSize: '14px', fontWeight: '500', color: '#374151' }}>
              {attendanceMsg}
            </div>
          )}
        </div>

        {/* Right Card: Apply for Leave Request Form Block */}
        <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0, color: '#374151', borderBottom: '2px solid #f3f4f6', paddingBottom: '10px' }}>📅 File Leave Application</h3>
          
          {leaveMsg && <div style={{ color: '#065f46', backgroundColor: '#d1fae5', padding: '10px', borderRadius: '4px', marginBottom: '15px', fontSize: '14px' }}>{leaveMsg}</div>}
          {leaveError && <div style={{ color: '#991b1b', backgroundColor: '#fee2e2', padding: '10px', borderRadius: '4px', marginBottom: '15px', fontSize: '14px' }}>{leaveError}</div>}

          <form onSubmit={handleLeaveSubmit}>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '15px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', color: '#4b5563', fontSize: '14px' }}>Start Date</label>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', color: '#4b5563', fontSize: '14px' }}>End Date</label>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} required style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box' }} />
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500', color: '#4b5563', fontSize: '14px' }}>Reason / Justification</label>
              <textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="State the reason for your leave request..." required rows="3" style={{ width: '100%', padding: '10px', border: '1px solid #d1d5db', borderRadius: '4px', boxSizing: 'border-box', resize: 'none' }}></textarea>
            </div>

            <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' }}>
              Submit Leave Application
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default EmployeeDashboard;