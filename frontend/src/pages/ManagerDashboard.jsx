import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const ManagerDashboard = () => {
  const { user, logout, token } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const config = {
    headers: { Authorization: `Bearer ${token}` }
  };

  // Fetch all employee leave applications
  const fetchLeaves = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/leaves', config);
      setLeaves(response.data.leaves);
    } catch (err) {
      setError('Failed to fetch leave logs configuration data.');
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  // Handle Approval or Rejection status patches
  const handleStatusUpdate = async (id, currentStatus) => {
    setMessage('');
    setError('');
    try {
      const response = await axios.put(`http://localhost:5000/api/leaves/${id}`, { status: currentStatus }, config);
      setMessage(`Status updated to ${currentStatus} successfully!`);
      fetchLeaves(); // Reload array updates instantly
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update leave item status.');
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', backgroundColor: '#f3f4f6', minHeight: '100vh', padding: '20px' }}>
      {/* Top Navbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: '15px 30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '24px' }}>
        <div>
          <h2 style={{ margin: 0, color: '#1f2937' }}>Manager Review Center</h2>
          <span style={{ color: '#6b7280', fontSize: '14px' }}>Logged in as: <strong>{user?.name}</strong></span>
        </div>
        <button onClick={logout} style={{ padding: '8px 16px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>Sign Out</button>
      </div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
        <h3 style={{ marginTop: 0, color: '#374151', borderBottom: '2px solid #f3f4f6', paddingBottom: '10px' }}>📋 Pending & Historical Staff Leaves</h3>
        
        {message && <div style={{ color: '#065f46', backgroundColor: '#d1fae5', padding: '12px', borderRadius: '4px', marginBottom: '15px', fontSize: '14px' }}>{message}</div>}
        {error && <div style={{ color: '#991b1b', backgroundColor: '#fee2e2', padding: '12px', borderRadius: '4px', marginBottom: '15px', fontSize: '14px' }}>{error}</div>}

        {leaves.length === 0 ? (
          <p style={{ color: '#6b7280', textAlign: 'center', padding: '20px' }}>No leave applications registered inside the database.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px', textAlign: 'left' }}>
            <thead>
              <tr style={{ backgroundColor: '#f9fafb', borderBottom: '2px solid #e5e7eb' }}>
                <th style={{ padding: '12px', color: '#4b5563' }}>Employee Name</th>
                <th style={{ padding: '12px', color: '#4b5563' }}>Timeline Dates</th>
                <th style={{ padding: '12px', color: '#4b5563' }}>Reasoning Statement</th>
                <th style={{ padding: '12px', color: '#4b5563' }}>Current Status</th>
                <th style={{ padding: '12px', color: '#4b5563', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {leaves.map((leave) => (
                <tr key={leave.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                  <td style={{ padding: '12px', fontWeight: '500' }}>{leave.name}</td>
                  <td style={{ padding: '12px', fontSize: '14px', color: '#374151' }}>{leave.start_date} to {leave.end_date}</td>
                  <td style={{ padding: '12px', fontSize: '14px', color: '#6b7280' }}>{leave.reason}</td>
                  <td style={{ padding: '12px' }}>
                    <span style={{ 
                      padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: 'bold',
                      backgroundColor: leave.status === 'Approved' ? '#d1fae5' : leave.status === 'Rejected' ? '#fee2e2' : '#fef3c7',
                      color: leave.status === 'Approved' ? '#065f46' : leave.status === 'Rejected' ? '#991b1b' : '#92400e'
                    }}>
                      {leave.status}
                    </span>
                  </td>
                  <td style={{ padding: '12px', display: 'flex', gap: '8px', justifyContent: 'center' }}>
                    {leave.status === 'Pending' ? (
                      <>
                        <button onClick={() => handleStatusUpdate(leave.id, 'Approved')} style={{ padding: '6px 12px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '13px', cursor: 'pointer', fontWeight: '600' }}>Approve</button>
                        <button onClick={() => handleStatusUpdate(leave.id, 'Rejected')} style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', fontSize: '13px', cursor: 'pointer', fontWeight: '600' }}>Reject</button>
                      </>
                    ) : (
                      <span style={{ fontSize: '13px', color: '#9ca3af', fontStyle: 'italic' }}>Archived</span>
                    )}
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

export default ManagerDashboard;