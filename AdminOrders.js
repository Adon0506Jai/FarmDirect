import React, { useState, useEffect } from 'react';
import { getStorageData, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import './AdminOrders.css';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const allOrders = getStorageData(storageKeys.ORDERS);
    setOrders(allOrders);
  };

  const getUserName = (userId) => {
    const users = getStorageData(storageKeys.USERS);
    const user = users.find(u => u.id === userId);
    return user ? user.name : 'Unknown';
  };

  const getStatusBadge = (status) => {
    const badges = {
      pending: { class: 'pending', label: 'Pending' },
      accepted: { class: 'accepted', label: 'Accepted' },
      delivered: { class: 'delivered', label: 'Delivered' },
      cancelled: { class: 'cancelled', label: 'Cancelled' }
    };
    return badges[status] || badges.pending;
  };

  return (
    <Layout>
      <div className="admin-orders">
        <div className="page-header">
          <h1>All Orders</h1>
          <p>View all orders on the platform</p>
        </div>

        {orders.length === 0 ? (
          <div className="empty-state">
            <p>No orders found</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => {
              const statusInfo = getStatusBadge(order.status);
              return (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div className="order-id">Order #{order.id.slice(-8)}</div>
                    <span className={`status-badge ${statusInfo.class}`}>
                      {statusInfo.label}
                    </span>
                  </div>
                  
                  <div className="order-details">
                    <div className="detail-row">
                      <span className="detail-label">Consumer:</span>
                      <span className="detail-value">{getUserName(order.consumerId)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Farmer:</span>
                      <span className="detail-value">{getUserName(order.farmerId)}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Total Amount:</span>
                      <span className="detail-value">₹{order.totalAmount}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Date:</span>
                      <span className="detail-value">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="order-items">
                    <strong>Items:</strong>
                    <ul>
                      {order.items.map((item, idx) => (
                        <li key={idx}>
                          {item.name} - Qty: {item.quantity} - ₹{item.price}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminOrders;
