import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    // Send unauthenticated users back to the login page
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // If the role doesn't match the required authorization level, bounce them back
    return <Navigate to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
