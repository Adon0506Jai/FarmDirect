import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStorageData, setStorageData, addToStorage, setCurrentUser, storageKeys, findUserByPhone } from '../utils/storage';
import Logo from '../components/Logo';
import TermsModal from '../components/TermsModal';
import './Signup.css';

const Signup = () => {
  const [step, setStep] = useState('role'); // 'role', 'farmer', 'consumer'
  const [role, setRole] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    password: '',
    address: '',
    fssaiDocUrl: '',
    profileImageUrl: ''
  });
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const [showTerms, setShowTerms] = useState(false);
  const navigate = useNavigate();

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setStep(selectedRole);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Full name is required');
      return false;
    }

    if (!formData.phone || formData.phone.length !== 10 || !/^\d+$/.test(formData.phone)) {
      setError('Please enter a valid 10-digit phone number');
      return false;
    }

    if (!formData.password || formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return false;
    }

    if (!formData.address.trim()) {
      setError('Address is required');
      return false;
    }

    if (role === 'farmer' && !formData.fssaiDocUrl.trim()) {
      setError('FSSAI Approval Document URL is required for farmers');
      return false;
    }

    if (!agreed) {
      setError('You must agree to the Terms & Conditions and Privacy Policy');
      return false;
    }

    // Check if phone already exists
    if (findUserByPhone(formData.phone)) {
      setError('Phone number already registered. Please login instead.');
      return false;
    }

    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    // Create user object
    const user = {
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      role: role,
      name: formData.name,
      phone: formData.phone,
      password: formData.password,
      address: formData.address,
      profileImageUrl: formData.profileImageUrl || '',
      createdAt: new Date().toISOString()
    };

    // Add farmer-specific fields
    if (role === 'farmer') {
      user.approved = false;
      user.status = 'pending';
      user.fssaiDocUrl = formData.fssaiDocUrl;
    }

    // Save user
    addToStorage(storageKeys.USERS, user);
    setCurrentUser(user);

    // Navigate based on role
    if (role === 'farmer') {
      navigate('/farmer/pending');
    } else if (role === 'consumer') {
      navigate('/consumer/dashboard');
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <Logo size="large" />
        
        {step === 'role' && (
          <>
            <h2>Create Account</h2>
            <p className="subtitle">Select your role to continue</p>
            
            <div className="role-selection">
              <button
                className="role-btn"
                onClick={() => handleRoleSelect('farmer')}
              >
                <span className="role-icon">🧑‍🌾</span>
                <span className="role-title">Farmer</span>
                <span className="role-desc">Sell your products directly</span>
              </button>
              
              <button
                className="role-btn"
                onClick={() => handleRoleSelect('consumer')}
              >
                <span className="role-icon">🛒</span>
                <span className="role-title">Consumer</span>
                <span className="role-desc">Buy fresh products from farmers</span>
              </button>
            </div>
            
            <p className="login-link">
              Already have an account? <a href="/login">Login</a>
            </p>
          </>
        )}

        {(step === 'farmer' || step === 'consumer') && (
          <>
            <h2>Sign Up as {role === 'farmer' ? 'Farmer' : 'Consumer'}</h2>
            
            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    phone: e.target.value.replace(/\D/g, '').slice(0, 10)
                  }))}
                  placeholder="Enter 10-digit phone number"
                  maxLength="10"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password *</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="Minimum 6 characters"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Address *</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="Enter your complete address"
                  rows="3"
                  required
                />
              </div>

              {role === 'farmer' && (
                <div className="form-group">
                  <label htmlFor="fssaiDocUrl">FSSAI Approval Document URL *</label>
                  <input
                    type="url"
                    id="fssaiDocUrl"
                    name="fssaiDocUrl"
                    value={formData.fssaiDocUrl}
                    onChange={handleInputChange}
                    placeholder="Enter image or PDF URL"
                    required
                  />
                  <small className="form-hint">Image / PDF URL only (no file upload)</small>
                </div>
              )}

              <div className="form-group">
                <label htmlFor="profileImageUrl">Profile Image URL (Optional)</label>
                <input
                  type="url"
                  id="profileImageUrl"
                  name="profileImageUrl"
                  value={formData.profileImageUrl}
                  onChange={handleInputChange}
                  placeholder="Enter image URL"
                />
              </div>

              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                  />
                  <span>
                    I agree to the{' '}
                    <button
                      type="button"
                      className="link-btn"
                      onClick={(e) => {
                        e.preventDefault();
                        setShowTerms(true);
                      }}
                    >
                      Terms & Conditions and Privacy Policy
                    </button>
                  </span>
                </label>
              </div>

              <button
                type="submit"
                className="btn-primary btn-full"
                disabled={!agreed}
              >
                Sign Up
              </button>
            </form>

            <button
              className="back-btn"
              onClick={() => setStep('role')}
            >
              ← Back to Role Selection
            </button>
          </>
        )}
      </div>

      <TermsModal isOpen={showTerms} onClose={() => setShowTerms(false)} />
    </div>
  );
};

export default Signup;
