import React, { useState } from 'react';
import { getCurrentUser, addToStorage, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import './ReportIssue.css';

const ReportIssue = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'general'
  });
  const [message, setMessage] = useState('');
  const currentUser = getCurrentUser();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description) {
      setMessage('Please fill all required fields');
      return;
    }

    const report = {
      id: `report_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      status: 'pending',
      solved: false,
      createdAt: new Date().toISOString(),
      solvedAt: null
    };

    addToStorage(storageKeys.REPORTS, report);
    setMessage('Issue reported successfully! Our team will look into it.');
    
    // Reset form
    setFormData({
      title: '',
      description: '',
      category: 'general'
    });
    
    setTimeout(() => setMessage(''), 5000);
  };

  return (
    <Layout>
      <div className="report-issue">
        <div className="page-header">
          <h1>Report an Issue</h1>
          <p>We're here to help! Please describe the issue you're experiencing.</p>
        </div>

        <div className="report-card">
          {message && (
            <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                <option value="general">General Issue</option>
                <option value="order">Order Related</option>
                <option value="product">Product Related</option>
                <option value="payment">Payment Issue</option>
                <option value="delivery">Delivery Issue</option>
                <option value="account">Account Issue</option>
                <option value="technical">Technical Problem</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="title">Issue Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Brief description of the issue"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Detailed Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Please provide as much detail as possible about the issue..."
                rows="6"
                required
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                Submit Report
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default ReportIssue;
