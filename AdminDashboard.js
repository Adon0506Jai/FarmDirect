import React, { useState, useEffect } from 'react';
import { getCurrentUser } from '../utils/storage';
import { getStorageData, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0
  });
  const currentUser = getCurrentUser();

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    const users = getStorageData(storageKeys.USERS);
    const products = getStorageData(storageKeys.PRODUCTS);
    const orders = getStorageData(storageKeys.ORDERS);

    setStats({
      totalUsers: users.length,
      totalProducts: products.length,
      totalOrders: orders.length
    });
  };

  return (
    <Layout>
      <div className="admin-dashboard">
        <div className="dashboard-header">
          <h1>Admin Dashboard</h1>
          <p className="welcome-text">Welcome, {currentUser.name}!</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">👥</div>
            <div className="stat-value">{stats.totalUsers}</div>
            <div className="stat-label">Total Users</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-value">{stats.totalProducts}</div>
            <div className="stat-label">Total Products</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🛒</div>
            <div className="stat-value">{stats.totalOrders}</div>
            <div className="stat-label">Total Orders</div>
          </div>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="actions-grid">
            <a href="/admin/users" className="action-card">
              <span className="action-icon">👥</span>
              <span className="action-label">Manage Users</span>
            </a>
            <a href="/admin/farmers" className="action-card">
              <span className="action-icon">✅</span>
              <span className="action-label">Approve Farmers</span>
            </a>
            <a href="/admin/products" className="action-card">
              <span className="action-icon">📦</span>
              <span className="action-label">Manage Products</span>
            </a>
            <a href="/admin/orders" className="action-card">
              <span className="action-icon">🛒</span>
              <span className="action-label">View Orders</span>
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminDashboard;
