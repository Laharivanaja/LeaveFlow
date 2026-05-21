import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import Login from './pages/Login.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import EmployeeDashboard from './pages/EmployeeDashboard.jsx';
import ManagerDashboard from './pages/ManagerDashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx'; // <-- Imported real component

// Inline rendering for the Unauthorized page barrier
const UnauthorizedView = () => {
  return (
    <div style={{ fontFamily: 'sans-serif', display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#fee2e2' }}>
      <div style={{ backgroundColor: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', textAlign: 'center', maxWidth: '450px' }}>
        <h2 style={{ color: '#dc2626', marginTop: 0 }}>🚫 Access Denied</h2>
        <p style={{ color: '#4b5563', marginBottom: '24px', lineHeight: '1.5' }}>
          Your security token does not hold the clearance required to view this specific department dashboard.
        </p>
        <a href="/login" style={{ padding: '10px 20px', backgroundColor: '#dc2626', color: '#fff', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '14px' }}>
          Return to Identity Gate
        </a>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Authentication Entrance Route */}
          <Route path="/login" element={<Login />} />

          {/* Protected Employee Operations Space */}
          <Route path="/employee" element={
            <ProtectedRoute allowedRoles={['Employee']}>
              <EmployeeDashboard />
            </ProtectedRoute>
          } />

          {/* Protected Manager Evaluation Space */}
          <Route path="/manager" element={
            <ProtectedRoute allowedRoles={['Manager']}>
              <ManagerDashboard />
            </ProtectedRoute>
          } />

          {/* Protected Admin Analytical Space */}
          <Route path="/admin" element={
            <ProtectedRoute allowedRoles={['Admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />

          {/* Explicit Security Access Warning Route */}
          <Route path="/unauthorized" element={<UnauthorizedView />} />

          {/* Catch-All Automatic Redirection fallback rule */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
