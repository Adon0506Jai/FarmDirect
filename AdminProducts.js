import React, { useState, useEffect } from 'react';
import { getCurrentUser, getStorageData, deleteStorageItem, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import ProductGrid from '../components/ProductGrid';
import './AdminProducts.css';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const currentUser = getCurrentUser();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const allProducts = getStorageData(storageKeys.PRODUCTS);
    setProducts(allProducts);
  };

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteStorageItem(storageKeys.PRODUCTS, productId);
      loadProducts();
      alert('Product deleted successfully!');
    }
  };

  const handleView = (product) => {
    alert(`Product: ${product.name}\nPrice: ₹${product.price}\nQuantity: ${product.quantity}`);
  };

  return (
    <Layout>
      <div className="admin-products">
        <div className="page-header">
          <h1>Manage Products</h1>
          <p>View and manage all products on the platform</p>
        </div>

        <ProductGrid
          products={products}
          currentUser={currentUser}
          onDelete={handleDelete}
          onView={handleView}
          onAddToCart={() => {}}
          onEdit={() => {}}
          onChat={() => {}}
        />
      </div>
    </Layout>
  );
};

function getCurrentUser() {
  try {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  } catch (error) {
    return null;
  }
}

export default AdminProducts;
