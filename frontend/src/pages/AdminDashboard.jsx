import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const AdminDashboard = () => {
  const { user, logout, token } = useAuth();
  const [attendance, setAttendance] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [error, setError] = useState('');

  const config = {
    headers: { Authorization: `Bearer ${token}` }
  };

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        // Fetch all attendance logs and leave requests simultaneously
        const [attendanceRes, leavesRes] = await Promise.all([
          axios.get('http://localhost:5000/api/attendance', config),
          axios.get('http://localhost:5000/api/leaves', config)
        ]);
        setAttendance(attendanceRes.data.records);
        setLeaves(leavesRes.data.leaves);
      } catch (err) {
        setError('Failed to load global administrative system data.');
      }
    };
    fetchAdminData();
  }, []);

  // Compute metric numbers for our summary cards
  const totalPendingLeaves = leaves.filter(l => l.status === 'Pending').length;
  const totalApprovedLeaves = leaves.filter(l => l.status === 'Approved').length;

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh', padding: '20px' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '15px 30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0, color: '#1f2937' }}>🛡️ Admin Control Tower</h2>
          <span style={{ color: '#6b7280', fontSize: '14px' }}>System Administrator: <strong>{user?.name}</strong></span>
        </div>
        <button onClick={logout} style={{ padding: '8px 16px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Sign Out</button>
      </div>

      {error && <div style={{ color: '#991b1b', backgroundColor: '#fee2e2', padding: '12px', borderRadius: '4px', marginBottom: '20px' }}>{error}</div>}

      {/* Summary Analytics Cards Box */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
        <div style={{ flex: 1, backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderLeft: '5px solid #3b82f6' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#6b7280', textTransform: 'uppercase', fontSize: '12px' }}>Total Shift Punches</h4>
          <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937' }}>{attendance.length}</span>
        </div>
        <div style={{ flex: 1, backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderLeft: '5px solid #f59e0b' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#6b7280', textTransform: 'uppercase', fontSize: '12px' }}>Pending Leave Claims</h4>
          <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937' }}>{totalPendingLeaves}</span>
        </div>
        <div style={{ flex: 1, backgroundColor: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderLeft: '5px solid #10b981' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#6b7280', textTransform: 'uppercase', fontSize: '12px' }}>Approved Applications</h4>
          <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937' }}>{totalApprovedLeaves}</span>
        </div>
      </div>

      {/* Global Attendance Log Monitor Grid Panel */}
      <div style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <h3 style={{ marginTop: 0, color: '#374151', borderBottom: '2px solid #f3f4f6', paddingBottom: '10px' }}>👁️ Real-Time Master Attendance Feed</h3>
        
        {attendance.length === 0 ? (
          <p style={{ color: '#6b7280', textAlign: 'center', padding: '20px' }}>No employee clock-in events recorded today.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9fafb', borderBottom: '2px solid #e5e7eb' }}>
                <th style={{ padding: '12px', color: '#4b5563' }}>Staff Member</th>
                <th style={{ padding: '12px', color: '#4b5563' }}>Log Date</th>
                <th style={{ padding: '12px', color: '#4b5563' }}>Check In</th>
                <th style={{ padding: '12px', color: '#4b5563' }}>Check Out</th>
                <th style={{ padding: '12px', color: '#4b5563' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((record) => (
                <tr key={record.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '12px', fontWeight: '500' }}>{record.name} <span style={{ fontSize: '11px', color: '#9ca3af', fontWeight: 'normal' }}>({record.role})</span></td>
                  <td style={{ padding: '12px', fontSize: '14px', color: '#374151' }}>{record.date}</td>
                  <td style={{ padding: '12px', fontSize: '14px', color: '#059669', fontWeight: '500' }}>{record.check_in}</td>
                  <td style={{ padding: '12px', fontSize: '14px', color: '#d97706', fontWeight: '500' }}>{record.check_out || '--:--:--'}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold', backgroundColor: '#d1fae5', color: '#065f46' }}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;