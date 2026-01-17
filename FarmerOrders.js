import React, { useState, useEffect } from 'react';
import { getCurrentUser, getStorageData, updateStorageItem, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import './FarmerOrders.css';

const FarmerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');
  const currentUser = getCurrentUser();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const allOrders = getStorageData(storageKeys.ORDERS);
    const myOrders = allOrders.filter(o => o.farmerId === currentUser.id);
    setOrders(myOrders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  };

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(o => o.status === filter);

  const getUserName = (userId) => {
    const users = getStorageData(storageKeys.USERS);
    const user = users.find(u => u.id === userId);
    return user ? user.name : 'Unknown';
  };

  const handleStatusUpdate = (orderId, newStatus) => {
    if (window.confirm(`Change order status to ${newStatus}?`)) {
      updateStorageItem(storageKeys.ORDERS, orderId, {
        status: newStatus
      });
      loadOrders();
      alert('Order status updated!');
    }
  };

  const handleChat = (order) => {
    window.location.href = `/farmer/chat/${order.consumerId}/${order.id}`;
  };

  return (
    <Layout>
      <div className="farmer-orders">
        <div className="page-header">
          <h1>My Orders</h1>
          <div className="filter-tabs">
            <button 
              className={filter === 'all' ? 'active' : ''}
              onClick={() => setFilter('all')}
            >
              All
            </button>
            <button 
              className={filter === 'pending' ? 'active' : ''}
              onClick={() => setFilter('pending')}
            >
              Pending
            </button>
            <button 
              className={filter === 'accepted' ? 'active' : ''}
              onClick={() => setFilter('accepted')}
            >
              Accepted
            </button>
            <button 
              className={filter === 'delivered' ? 'active' : ''}
              onClick={() => setFilter('delivered')}
            >
              Delivered
            </button>
          </div>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="empty-state">
            <p>No {filter === 'all' ? '' : filter} orders found</p>
          </div>
        ) : (
          <div className="orders-list">
            {filteredOrders.map(order => (
              <div key={order.id} className="order-card">
                <div className="order-header">
                  <div>
                    <div className="order-id">Order #{order.id.slice(-8)}</div>
                    <div className="order-date">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <span className={`status-badge ${order.status}`}>
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
                
                <div className="order-details">
                  <div className="detail-item">
                    <span className="detail-label">Consumer:</span>
                    <span className="detail-value">{getUserName(order.consumerId)}</span>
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

                <div className="order-actions">
                  {order.status === 'pending' && (
                    <>
                      <button 
                        className="btn-accept"
                        onClick={() => handleStatusUpdate(order.id, 'accepted')}
                      >
                        Accept Order
                      </button>
                      <button 
                        className="btn-reject"
                        onClick={() => handleStatusUpdate(order.id, 'cancelled')}
                      >
                        Reject
                      </button>
                    </>
                  )}
                  {order.status === 'accepted' && (
                    <button 
                      className="btn-deliver"
                      onClick={() => handleStatusUpdate(order.id, 'delivered')}
                    >
                      Mark as Delivered
                    </button>
                  )}
                  <button 
                    className="btn-chat"
                    onClick={() => handleChat(order)}
                  >
                    Chat with Consumer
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

export default FarmerOrders;
