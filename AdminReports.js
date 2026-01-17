import React, { useState, useEffect } from 'react';
import { getStorageData, updateStorageItem, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import './AdminReports.css';

const AdminReports = () => {
  const [reports, setReports] = useState([]);
  const [filter, setFilter] = useState('all'); // all, pending, solved

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = () => {
    const allReports = getStorageData(storageKeys.REPORTS);
    setReports(allReports.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  };

  const filteredReports = () => {
    if (filter === 'pending') {
      return reports.filter(r => !r.solved);
    } else if (filter === 'solved') {
      return reports.filter(r => r.solved);
    }
    return reports;
  };

  const handleSolveIssue = (reportId) => {
    if (window.confirm('Mark this issue as solved?')) {
      updateStorageItem(storageKeys.REPORTS, reportId, {
        solved: true,
        status: 'solved',
        solvedAt: new Date().toISOString()
      });
      loadReports();
      alert('Issue marked as solved!');
    }
  };

  const getCategoryBadge = (category) => {
    const badges = {
      general: { class: 'general', label: 'General' },
      order: { class: 'order', label: 'Order' },
      product: { class: 'product', label: 'Product' },
      payment: { class: 'payment', label: 'Payment' },
      delivery: { class: 'delivery', label: 'Delivery' },
      account: { class: 'account', label: 'Account' },
      technical: { class: 'technical', label: 'Technical' },
      other: { class: 'other', label: 'Other' }
    };
    return badges[category] || badges.general;
  };

  const pendingReports = reports.filter(r => !r.solved);
  const solvedReports = reports.filter(r => r.solved);

  return (
    <Layout>
      <div className="admin-reports">
        <div className="page-header">
          <h1>Issue Reports</h1>
          <p>Manage and resolve user-reported issues</p>
        </div>

        <div className="filter-tabs">
          <button 
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All Reports ({reports.length})
          </button>
          <button 
            className={filter === 'pending' ? 'active' : ''}
            onClick={() => setFilter('pending')}
          >
            Pending ({pendingReports.length})
          </button>
          <button 
            className={filter === 'solved' ? 'active' : ''}
            onClick={() => setFilter('solved')}
          >
            Solved ({solvedReports.length})
          </button>
        </div>

        <div className="reports-container">
          <div className="reports-columns">
            <div className="reports-column pending-column">
              <div className="column-header">
                <h2>Pending Issues</h2>
                <span className="count-badge">{pendingReports.length}</span>
              </div>
              {pendingReports.length === 0 ? (
                <div className="empty-state">
                  <p>No pending issues</p>
                </div>
              ) : (
                <div className="reports-list">
                  {pendingReports.map(report => {
                    const categoryInfo = getCategoryBadge(report.category);
                    return (
                      <div key={report.id} className="report-card pending">
                        <div className="report-header">
                          <div>
                            <h3>{report.title}</h3>
                            <div className="report-meta">
                              <span className="report-user">
                                {report.userName} ({report.userRole})
                              </span>
                              <span className="report-date">
                                {new Date(report.createdAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          <span className={`category-badge ${categoryInfo.class}`}>
                            {categoryInfo.label}
                          </span>
                        </div>
                        
                        <div className="report-description">
                          <p>{report.description}</p>
                        </div>

                        <div className="report-actions">
                          <button 
                            className="btn-solve"
                            onClick={() => handleSolveIssue(report.id)}
                          >
                            ✓ Issue Solved
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="reports-column solved-column">
              <div className="column-header">
                <h2>Solved Issues</h2>
                <span className="count-badge solved">{solvedReports.length}</span>
              </div>
              {solvedReports.length === 0 ? (
                <div className="empty-state">
                  <p>No solved issues</p>
                </div>
              ) : (
                <div className="reports-list">
                  {solvedReports.map(report => {
                    const categoryInfo = getCategoryBadge(report.category);
                    return (
                      <div key={report.id} className="report-card solved">
                        <div className="report-header">
                          <div>
                            <h3>{report.title}</h3>
                            <div className="report-meta">
                              <span className="report-user">
                                {report.userName} ({report.userRole})
                              </span>
                              <span className="report-date">
                                Solved: {new Date(report.solvedAt).toLocaleDateString()}
                              </span>
                            </div>
                          </div>
                          <span className={`category-badge ${categoryInfo.class}`}>
                            {categoryInfo.label}
                          </span>
                        </div>
                        
                        <div className="report-description">
                          <p>{report.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminReports;
