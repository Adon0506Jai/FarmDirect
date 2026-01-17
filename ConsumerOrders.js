import React, { useState, useEffect } from 'react';
import { getCurrentUser, getStorageData, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import './ConsumerOrders.css';

const ConsumerOrders = () => {
  const [orders, setOrders] = useState([]);
  const currentUser = getCurrentUser();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const allOrders = getStorageData(storageKeys.ORDERS);
    const myOrders = allOrders.filter(o => o.consumerId === currentUser.id);
    setOrders(myOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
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

  const handleChat = (order) => {
    window.location.href = `/consumer/chat/${order.farmerId}/${order.id}`;
  };

  return (
    <Layout>
      <div className="consumer-orders">
        <div className="page-header">
          <h1>My Orders</h1>
        </div>

        {orders.length === 0 ? (
          <div className="empty-state">
            <p>No orders yet</p>
            <a href="/consumer/dashboard" className="btn-primary">
              Start Shopping
            </a>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => {
              const statusInfo = getStatusBadge(order.status);
              return (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div>
                      <div className="order-id">Order #{order.id.slice(-8)}</div>
                      <div className="order-date">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <span className={`status-badge ${statusInfo.class}`}>
                      {statusInfo.label}
                    </span>
                  </div>
                  
                  <div className="order-details">
                    <div className="detail-item">
                      <span className="detail-label">Farmer:</span>
                      <span className="detail-value">{getUserName(order.farmerId)}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">Total Amount:</span>
                      <span className="detail-value">₹{order.totalAmount}</span>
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

                  <button 
                    className="btn-chat"
                    onClick={() => handleChat(order)}
                  >
                    Chat with Farmer
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ConsumerOrders;
