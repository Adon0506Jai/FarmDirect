import React from 'react';
import { getStorageData, storageKeys } from '../utils/storage';
import './ProductGrid.css';

const ProductGrid = ({ products, currentUser, onAddToCart, onEdit, onDelete, onChat, onView }) => {
  const getFarmerName = (farmerId) => {
    const users = getStorageData(storageKeys.USERS);
    const farmer = users.find(u => u.id === farmerId);
    return farmer ? farmer.name : 'Unknown Farmer';
  };

  return (
    <div className="product-grid">
      {products.length === 0 ? (
        <div className="empty-state">
          <p>No products available</p>
        </div>
      ) : (
        products.map(product => (
          <div key={product.id} className="product-card">
            <div className="product-image">
              <img 
                src={product.imageUrl || 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Product'} 
                alt={product.name}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x200/4CAF50/FFFFFF?text=Product';
                }}
              />
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <div className="product-price">₹{product.price}</div>
              <div className="product-quantity">Available: {product.quantity}</div>
              <div className="product-farmer">Farmer: {getFarmerName(product.farmerId)}</div>
              
              <div className="product-actions">
                {currentUser?.role === 'consumer' && (
                  <>
                    <button 
                      className="btn-add-cart"
                      onClick={() => onAddToCart(product)}
                      disabled={product.quantity === 0}
                    >
                      Add to Cart
                    </button>
                    <button 
                      className="btn-chat"
                      onClick={() => onChat(product)}
                    >
                      Chat with Farmer
                    </button>
                  </>
                )}
                
                {currentUser?.role === 'farmer' && product.farmerId === currentUser.id && (
                  <>
                    <button 
                      className="btn-edit"
                      onClick={() => onEdit(product)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn-delete"
                      onClick={() => onDelete(product.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
                
                {currentUser?.role === 'admin' && (
                  <>
                    {onView && (
                      <button 
                        className="btn-view"
                        onClick={() => onView(product)}
                      >
                        View
                      </button>
                    )}
                    {onDelete && (
                      <button 
                        className="btn-delete"
                        onClick={() => onDelete(product.id)}
                      >
                        Delete
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ProductGrid;
