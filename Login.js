import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { findUserByPhone, setCurrentUser, getStorageData, storageKeys } from '../utils/storage';
import Logo from '../components/Logo';
import './Login.css';

const Login = () => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Hardcoded admin credentials
  const adminCredentials = [
    { phone: '9000000001', password: 'admin@1' },
    { phone: '9000000002', password: 'admin@2' },
    { phone: '9000000003', password: 'admin@3' }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validate phone
    if (!phone || phone.length !== 10 || !/^\d+$/.test(phone)) {
      setError('Please enter a valid 10-digit phone number');
      return;
    }

    // Validate password
    if (!password || password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    // Check if admin
    const admin = adminCredentials.find(
      cred => cred.phone === phone && cred.password === password
    );

    if (admin) {
      // Get admin user from storage
      const users = getStorageData(storageKeys.USERS);
      const adminUser = users.find(u => u.phone === phone && u.role === 'admin');
      if (adminUser) {
        setCurrentUser(adminUser);
        navigate('/admin/dashboard');
        return;
      }
    }

    // Check regular users
    const user = findUserByPhone(phone);

    if (!user) {
      setError('User not found. Please sign up first.');
      return;
    }

    if (user.password !== password) {
      setError('Invalid phone number or password');
      return;
    }

    // Check if farmer is approved
    if (user.role === 'farmer' && !user.approved) {
      setError('Your account is pending admin approval. Please wait for verification.');
      return;
    }

    // Login successful
    setCurrentUser(user);
    
    // Navigate based on role
    if (user.role === 'admin') {
      navigate('/admin/dashboard');
    } else if (user.role === 'farmer') {
      navigate('/farmer/dashboard');
    } else if (user.role === 'consumer') {
      navigate('/consumer/dashboard');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <Logo size="large" />
        <h2>Welcome Back</h2>
        <p className="subtitle">Login to your account</p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="Enter 10-digit phone number"
              maxLength="10"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn-primary btn-full">
            Login
          </button>
        </form>

        <p className="signup-link">
          Don't have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
