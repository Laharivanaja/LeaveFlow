import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const EmployeeDashboard = () => {
  const { user, logout, token } = useAuth();
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [attendanceMessage, setAttendanceMessage] = useState('');
  const [attendanceError, setAttendanceError] = useState('');
  const [leaveMessage, setLeaveMessage] = useState('');
  const [leaveError, setLeaveError] = useState('');

  const config = {
    headers: { Authorization: `Bearer ${token}` }
  };

  const handleCheckIn = async () => {
    setAttendanceMessage('');
    setAttendanceError('');
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/attendance/checkin`, {}, config);
      setAttendanceMessage(response.data.message || '🎉 Checked in successfully!');
    } catch (err) {
      setAttendanceError(err.response?.data?.error || 'Failed to complete check-in operation.');
    }
  };

  const handleCheckOut = async () => {
    setAttendanceMessage('');
    setAttendanceError('');
    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/attendance/checkout`, {}, config);
      setAttendanceMessage(response.data.message || '🚀 Checked out successfully!');
    } catch (err) {
      setAttendanceError(err.response?.data?.error || 'Failed to complete check-out operation.');
    }
  };

  const handleLeaveSubmit = async (e) => {
    e.preventDefault();
    setLeaveMessage('');
    setLeaveError('');

    if (!startDate || !endDate || !reason) {
      setLeaveError('Please complete all fields within the leave execution matrix.');
      return;
    }

    try {
      const response = await axios.post(`${import.meta.env.VITE_API_BASE_URL}/api/leaves`, {
        startDate,
        endDate,
        reason
      }, config);
      setLeaveMessage(response.data.message || '🎉 Leave application submitted successfully!');
      setStartDate('');
      setEndDate('');
      setReason('');
    } catch (err) {
      setLeaveError(err.response?.data?.error || 'Leave submission operations deployment failure.');
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '15px 30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0, color: '#1f2937' }}>LeaveFlow Hub</h2>
          <span style={{ color: '#6b7280', fontSize: '14px' }}>Welcome back, <strong>{user?.name}</strong> (Employee)</span>
        </div>
        <button onClick={logout} style={{ padding: '8px 16px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Sign Out</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <h3 style={{ marginTop: 0, color: '#374151', marginBottom: '20px' }}>🕒 Daily Attendance Logger</h3>
          <p style={{ color: '#6b7280', textAlign: 'center', marginBottom: '30px', fontSize: '14px', lineHeight: '1.5' }}>Log your standard daily shift timing coordinates below. The system restricts double check-ins.</p>
          
          <div style={{ display: 'flex', gap: '16px', width: '100%', marginBottom: '20px' }}>
            <button onClick={handleCheckIn} style={{ flex: 1, padding: '14px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px' }}>Punch Check-In</button>
            <button onClick={handleCheckOut} style={{ flex: 1, padding: '14px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px' }}>Punch Check-Out</button>
          </div>

          {attendanceMessage && <div style={{ color: '#065f46', backgroundColor: '#d1fae5', padding: '12px', borderRadius: '6px', width: '100%', textAlign: 'center', fontSize: '14px' }}>{attendanceMessage}</div>}
          {attendanceError && <div style={{ color: '#991b1b', backgroundColor: '#fee2e2', padding: '12px', borderRadius: '6px', width: '100%', textAlign: 'center', fontSize: '14px' }}>❌ {attendanceError}</div>}
        </div>

        <div style={{ backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginTop: 0, color: '#374151', marginBottom: '20px', textAlign: 'center' }}>📅 File Leave Application</h3>
          
          {leaveMessage && <div style={{ color: '#065f46', backgroundColor: '#d1fae5', padding: '12px', borderRadius: '6px', marginBottom: '15px', textAlign: 'center', fontSize: '14px' }}>🎉 {leaveMessage}</div>}
          {leaveError && <div style={{ color: '#991b1b', backgroundColor: '#fee2e2', padding: '12px', borderRadius: '6px', marginBottom: '15px', textAlign: 'center', fontSize: '14px' }}>{leaveError}</div>}

          <form onSubmit={handleLeaveSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', color: '#4b5563', fontWeight: '500' }}>Start Date</label>
                <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1e5e7', boxSizing: 'border-box' }} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', color: '#4b5563', fontWeight: '500' }}>End Date</label>
                <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1e5e7', boxSizing: 'border-box' }} />
              </div>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '13px', color: '#4b5563', fontWeight: '500' }}>Reason / Justification</label>
              <textarea rows="4" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="State the reason for your leave request..." style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #d1e5e7', boxSizing: 'border-box', fontFamily: 'sans-serif' }}></textarea>
            </div>
            <button type="submit" style={{ padding: '14px', backgroundColor: '#4f46e5', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px', marginTop: '10px' }}>Submit Leave Application</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EmployeeDashboard;