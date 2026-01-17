import React from 'react';
import { Navigate } from 'react-router-dom';
import { getCurrentUser } from '../utils/storage';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const user = getCurrentUser();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check if farmer is approved
  if (user.role === 'farmer' && !user.approved) {
    return <Navigate to="/farmer/pending" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to={`/${user.role}/dashboard`} replace />;
  }

  return children;
};

export default ProtectedRoute;
