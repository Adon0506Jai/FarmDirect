import React, { useState, useEffect } from 'react';
import { getStorageData, updateStorageItem, deleteStorageItem, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import './AdminFarmers.css';

const AdminFarmers = () => {
  const [farmers, setFarmers] = useState([]);

  useEffect(() => {
    loadFarmers();
  }, []);

  const loadFarmers = () => {
    const users = getStorageData(storageKeys.USERS);
    const pendingFarmers = users.filter(u => u.role === 'farmer' && !u.approved);
    setFarmers(pendingFarmers);
  };

  const handleApprove = (farmerId) => {
    if (window.confirm('Approve this farmer?')) {
      updateStorageItem(storageKeys.USERS, farmerId, {
        approved: true,
        status: 'approved'
      });
      loadFarmers();
      alert('Farmer approved successfully!');
    }
  };

  const handleReject = (farmerId) => {
    if (window.confirm('Reject this farmer? This action cannot be undone.')) {
      deleteStorageItem(storageKeys.USERS, farmerId);
      loadFarmers();
      alert('Farmer rejected and removed.');
    }
  };

  return (
    <Layout>
      <div className="admin-farmers">
        <div className="page-header">
          <h1>Farmer Approval Panel</h1>
          <p>Review and approve farmer registration requests</p>
        </div>

        {farmers.length === 0 ? (
          <div className="empty-state">
            <p>No pending farmer approvals</p>
          </div>
        ) : (
          <div className="farmers-list">
            {farmers.map(farmer => (
              <div key={farmer.id} className="farmer-card">
                <div className="farmer-info">
                  <h3>{farmer.name}</h3>
                  <div className="farmer-details">
                    <div className="detail-item">
                      <span className="detail-label">Phone:</span>
                      <span className="detail-value">{farmer.phone}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Address:</span>
                      <span className="detail-value">{farmer.address}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Status:</span>
                      <span className="status-badge pending">Pending</span>
                    </div>
                  </div>
                  
                  {farmer.fssaiDocUrl && (
                    <div className="fssai-section">
                      <span className="detail-label">FSSAI Document:</span>
                      <a 
                        href={farmer.fssaiDocUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="fssai-link"
                      >
                        View Document
                      </a>
                      {farmer.fssaiDocUrl.match(/\.(jpg|jpeg|png|gif|webp)$/i) && (
                        <div className="fssai-preview">
                          <img 
                            src={farmer.fssaiDocUrl} 
                            alt="FSSAI Document" 
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="farmer-actions">
                  <button 
                    className="btn-approve"
                    onClick={() => handleApprove(farmer.id)}
                  >
                    ✓ Approve
                  </button>
                  <button 
                    className="btn-reject"
                    onClick={() => handleReject(farmer.id)}
                  >
                    ✗ Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminFarmers;
