import React, { useState, useEffect } from 'react';
import { getCurrentUser } from '../utils/storage';
import { getStorageData, setStorageData, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import ProductGrid from '../components/ProductGrid';
import './FarmerDashboard.css';

const FarmerDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({
    totalProducts: 0,
    pendingOrders: 0,
    acceptedOrders: 0,
    deliveredOrders: 0
  });
  const currentUser = getCurrentUser();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const allProducts = getStorageData(storageKeys.PRODUCTS);
    const myProducts = allProducts.filter(p => p.farmerId === currentUser.id);
    setProducts(myProducts);

    const allOrders = getStorageData(storageKeys.ORDERS);
    const myOrders = allOrders.filter(o => o.farmerId === currentUser.id);
    setOrders(myOrders);

    setStats({
      totalProducts: myProducts.length,
      pendingOrders: myOrders.filter(o => o.status === 'pending').length,
      acceptedOrders: myOrders.filter(o => o.status === 'accepted').length,
      deliveredOrders: myOrders.filter(o => o.status === 'delivered').length
    });
  };

  const handleEdit = (product) => {
    window.location.href = `/farmer/products`;
  };

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      const allProducts = getStorageData(storageKeys.PRODUCTS);
      const filtered = allProducts.filter(p => p.id !== productId);
      setStorageData(storageKeys.PRODUCTS, filtered);
      loadData();
    }
  };

  const handleChat = () => {
    // Navigate to chat
    window.location.href = '/farmer/chat';
  };

  return (
    <Layout>
      <div className="farmer-dashboard">
        <div className="dashboard-header">
          <h1>Farmer Dashboard</h1>
          <p className="welcome-text">Welcome back, {currentUser.name}!</p>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-value">{stats.totalProducts}</div>
            <div className="stat-label">Total Products</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏳</div>
            <div className="stat-value">{stats.pendingOrders}</div>
            <div className="stat-label">Pending Orders</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-value">{stats.acceptedOrders}</div>
            <div className="stat-label">Accepted Orders</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🚚</div>
            <div className="stat-value">{stats.deliveredOrders}</div>
            <div className="stat-label">Delivered Orders</div>
          </div>
        </div>

        <div className="section-header">
          <h2>My Products</h2>
          <a href="/farmer/products/add" className="btn-primary">
            + Add Product
          </a>
        </div>

        <ProductGrid
          products={products}
          currentUser={currentUser}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onChat={handleChat}
          onAddToCart={() => {}}
        />
      </div>
    </Layout>
  );
};

export default FarmerDashboard;
