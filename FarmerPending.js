import React from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';
import './FarmerPending.css';

const FarmerPending = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  return (
    <div className="pending-container">
      <div className="pending-card">
        <Logo size="medium" />
        <div className="pending-icon">⏳</div>
        <h2>Account Pending Approval</h2>
        <p className="pending-message">
          Your account is pending admin approval. Please wait for verification.
        </p>
        <p className="pending-info">
          Once your account is approved by an administrator, you'll be able to access your dashboard and start selling your products.
        </p>
        <button className="btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default FarmerPending;
