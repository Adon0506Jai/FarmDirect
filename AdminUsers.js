import React, { useState, useEffect } from 'react';
import { getStorageData, updateStorageItem, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import './AdminUsers.css';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const allUsers = getStorageData(storageKeys.USERS);
    // Filter out admins
    const regularUsers = allUsers.filter(u => u.role !== 'admin');
    setUsers(regularUsers);
  };

  const handleBlockToggle = (userId) => {
    const user = users.find(u => u.id === userId);
    const newBlockedStatus = !user.blocked;
    
    updateStorageItem(storageKeys.USERS, userId, {
      blocked: newBlockedStatus
    });
    
    loadUsers();
    alert(`User ${newBlockedStatus ? 'blocked' : 'unblocked'} successfully!`);
  };

  return (
    <Layout>
      <div className="admin-users">
        <div className="page-header">
          <h1>Manage Users</h1>
          <p>View and manage all platform users</p>
        </div>

        <div className="users-table">
          <div className="table-header">
            <div className="table-cell">Name</div>
            <div className="table-cell">Phone</div>
            <div className="table-cell">Role</div>
            <div className="table-cell">Status</div>
            <div className="table-cell">Actions</div>
          </div>

          {users.length === 0 ? (
            <div className="empty-state">
              <p>No users found</p>
            </div>
          ) : (
            users.map(user => (
              <div key={user.id} className="table-row">
                <div className="table-cell">{user.name}</div>
                <div className="table-cell">{user.phone}</div>
                <div className="table-cell">
                  <span className={`role-badge ${user.role}`}>
                    {user.role}
                  </span>
                </div>
                <div className="table-cell">
                  {user.role === 'farmer' && (
                    <span className={`status-badge ${user.approved ? 'approved' : 'pending'}`}>
                      {user.approved ? 'Approved' : 'Pending'}
                    </span>
                  )}
                  {user.blocked && (
                    <span className="status-badge blocked">Blocked</span>
                  )}
                  {!user.blocked && user.role !== 'farmer' && (
                    <span className="status-badge active">Active</span>
                  )}
                </div>
                <div className="table-cell">
                  <button
                    className={`btn-toggle ${user.blocked ? 'btn-unblock' : 'btn-block'}`}
                    onClick={() => handleBlockToggle(user.id)}
                  >
                    {user.blocked ? 'Unblock' : 'Block'}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AdminUsers;
