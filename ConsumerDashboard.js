import React, { useState, useEffect } from 'react';
import { getCurrentUser } from '../utils/storage';
import { getStorageData, setStorageData, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import ProductGrid from '../components/ProductGrid';
import './ConsumerDashboard.css';

const ConsumerDashboard = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const currentUser = getCurrentUser();

  useEffect(() => {
    loadProducts();
    loadCart();
  }, []);

  const loadProducts = () => {
    const allProducts = getStorageData(storageKeys.PRODUCTS);
    // Only show approved products from approved farmers
    const users = getStorageData(storageKeys.USERS);
    const approvedFarmers = users.filter(u => u.role === 'farmer' && u.approved);
    const approvedFarmerIds = approvedFarmers.map(f => f.id);
    const availableProducts = allProducts.filter(
      p => approvedFarmerIds.includes(p.farmerId) && p.quantity > 0
    );
    setProducts(availableProducts);
  };

  const loadCart = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  };

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('cart', JSON.stringify(newCart));
  };

  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.productId === product.id);
    if (existingItem) {
      if (existingItem.quantity >= product.quantity) {
        alert('Cannot add more. Limited stock available.');
        return;
      }
      const updatedCart = cart.map(item =>
        item.productId === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      saveCart(updatedCart);
    } else {
      saveCart([...cart, { productId: product.id, quantity: 1, product }]);
    }
    alert('Product added to cart!');
  };

  const handleChat = (product) => {
    // Navigate to chat - will implement chat page
    window.location.href = `/consumer/chat/${product.farmerId}`;
  };

  return (
    <Layout>
      <div className="consumer-dashboard">
        <div className="dashboard-header">
          <h1>Browse Products</h1>
          <div className="info-banner">
            <div className="info-item">
              <span className="info-icon">💬</span>
              <span>Chat directly with farmers</span>
            </div>
            <div className="info-item">
              <span className="info-icon">🚚</span>
              <span>Delivery within 16 hours</span>
            </div>
          </div>
        </div>

        <ProductGrid
          products={products}
          currentUser={currentUser}
          onAddToCart={handleAddToCart}
          onChat={handleChat}
        />
      </div>
    </Layout>
  );
};

export default ConsumerDashboard;
