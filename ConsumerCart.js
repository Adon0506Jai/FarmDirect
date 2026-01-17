import React, { useState, useEffect } from 'react';
import { getCurrentUser, getStorageData, addToStorage, updateStorageItem, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import './ConsumerCart.css';

const ConsumerCart = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const currentUser = getCurrentUser();

  useEffect(() => {
    loadCart();
  }, []);

  useEffect(() => {
    calculateTotal();
  }, [cart]);

  const loadCart = () => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      const cartItems = JSON.parse(savedCart);
      // Load full product details
      const products = getStorageData(storageKeys.PRODUCTS);
      const cartWithProducts = cartItems.map(item => {
        const product = products.find(p => p.id === item.productId);
        return { ...item, product };
      }).filter(item => item.product); // Remove items if product no longer exists
      setCart(cartWithProducts);
      localStorage.setItem('cart', JSON.stringify(cartWithProducts));
    }
  };

  const calculateTotal = () => {
    const totalAmount = cart.reduce((sum, item) => {
      return sum + (item.product.price * item.quantity);
    }, 0);
    setTotal(totalAmount);
  };

  const updateQuantity = (productId, newQuantity) => {
    const product = cart.find(item => item.productId === productId)?.product;
    if (newQuantity > product.quantity) {
      alert('Cannot add more. Limited stock available.');
      return;
    }
    if (newQuantity < 1) {
      removeItem(productId);
      return;
    }
    const updatedCart = cart.map(item =>
      item.productId === productId
        ? { ...item, quantity: newQuantity }
        : item
    );
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const removeItem = (productId) => {
    const updatedCart = cart.filter(item => item.productId !== productId);
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    // Group items by farmer
    const ordersByFarmer = {};
    cart.forEach(item => {
      const farmerId = item.product.farmerId;
      if (!ordersByFarmer[farmerId]) {
        ordersByFarmer[farmerId] = [];
      }
      ordersByFarmer[farmerId].push(item);
    });

    // Create orders for each farmer
    Object.keys(ordersByFarmer).forEach(farmerId => {
      const items = ordersByFarmer[farmerId];
      const totalAmount = items.reduce((sum, item) => {
        return sum + (item.product.price * item.quantity);
      }, 0);

      const order = {
        id: `order_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        consumerId: currentUser.id,
        farmerId: farmerId,
        items: items.map(item => ({
          productId: item.productId,
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price
        })),
        totalAmount: totalAmount,
        status: 'pending',
        createdAt: new Date().toISOString()
      };

      addToStorage(storageKeys.ORDERS, order);

      // Update product quantities
      items.forEach(item => {
        const product = getStorageData(storageKeys.PRODUCTS).find(p => p.id === item.productId);
        if (product) {
          updateStorageItem(storageKeys.PRODUCTS, product.id, {
            quantity: product.quantity - item.quantity
          });
        }
      });
    });

    // Clear cart
    setCart([]);
    localStorage.removeItem('cart');

    alert('Order placed successfully!');
    window.location.href = '/consumer/orders';
  };

  return (
    <Layout>
      <div className="consumer-cart">
        <div className="page-header">
          <h1>Shopping Cart</h1>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <a href="/consumer/dashboard" className="btn-primary">
              Continue Shopping
            </a>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map(item => (
                <div key={item.productId} className="cart-item">
                  <div className="item-image">
                    <img 
                      src={item.product.imageUrl || 'https://via.placeholder.com/100x100/4CAF50/FFFFFF?text=Product'} 
                      alt={item.product.name}
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/100x100/4CAF50/FFFFFF?text=Product';
                      }}
                    />
                  </div>
                  <div className="item-details">
                    <h3>{item.product.name}</h3>
                    <p className="item-price">₹{item.product.price} each</p>
                    <div className="quantity-controls">
                      <button onClick={() => updateQuantity(item.productId, item.quantity - 1)}>
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
                        +
                      </button>
                    </div>
                  </div>
                  <div className="item-total">
                    <div className="total-price">₹{item.product.price * item.quantity}</div>
                    <button 
                      className="remove-btn"
                      onClick={() => removeItem(item.productId)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>₹{total}</span>
              </div>
              <div className="summary-row total">
                <span>Total:</span>
                <span>₹{total}</span>
              </div>
              <button className="btn-checkout" onClick={handleCheckout}>
                Place Order
              </button>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};

export default ConsumerCart;
