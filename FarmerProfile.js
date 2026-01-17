import React, { useState, useEffect } from 'react';
import { getCurrentUser, updateStorageItem, setCurrentUser, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import './FarmerProfile.css';

const FarmerProfile = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    profileImageUrl: '',
    fssaiDocUrl: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setFormData({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
        profileImageUrl: user.profileImageUrl || '',
        fssaiDocUrl: user.fssaiDocUrl || ''
      });
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = getCurrentUser();
    
    if (!formData.name || !formData.phone || !formData.address) {
      setMessage('Please fill all required fields');
      return;
    }

    const updatedUser = {
      ...user,
      name: formData.name,
      phone: formData.phone,
      address: formData.address,
      profileImageUrl: formData.profileImageUrl,
      fssaiDocUrl: formData.fssaiDocUrl
    };

    updateStorageItem(storageKeys.USERS, user.id, updatedUser);
    setCurrentUser(updatedUser);
    setMessage('Profile updated successfully!');
    
    setTimeout(() => setMessage(''), 3000);
  };

  const user = getCurrentUser();

  return (
    <Layout>
      <div className="farmer-profile">
        <div className="page-header">
          <h1>My Profile</h1>
        </div>

        <div className="profile-card">
          {message && (
            <div className={`message ${message.includes('success') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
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
                maxLength="10"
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
                rows="3"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="profileImageUrl">Profile Image URL</label>
              <input
                type="url"
                id="profileImageUrl"
                name="profileImageUrl"
                value={formData.profileImageUrl}
                onChange={handleInputChange}
                placeholder="Enter image URL"
              />
            </div>

            <div className="form-group">
              <label htmlFor="fssaiDocUrl">FSSAI Approval Document URL</label>
              <input
                type="url"
                id="fssaiDocUrl"
                name="fssaiDocUrl"
                value={formData.fssaiDocUrl}
                onChange={handleInputChange}
                placeholder="Enter document URL"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                Update Profile
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default FarmerProfile;
