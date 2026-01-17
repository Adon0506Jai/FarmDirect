import React, { useState, useEffect } from 'react';
import { getCurrentUser, getStorageData, addToStorage, updateStorageItem, deleteStorageItem, storageKeys } from '../utils/storage';
import Layout from '../components/Layout';
import ProductGrid from '../components/ProductGrid';
import './FarmerProducts.css';

const FarmerProducts = () => {
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    quantity: '',
    imageUrl: ''
  });
  const currentUser = getCurrentUser();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const allProducts = getStorageData(storageKeys.PRODUCTS);
    const myProducts = allProducts.filter(p => p.farmerId === currentUser.id);
    setProducts(myProducts);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.price || !formData.quantity) {
      alert('Please fill all required fields');
      return;
    }

    if (editingProduct) {
      updateStorageItem(storageKeys.PRODUCTS, editingProduct.id, {
        name: formData.name,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity),
        imageUrl: formData.imageUrl || ''
      });
      alert('Product updated successfully!');
    } else {
      const product = {
        id: `product_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        farmerId: currentUser.id,
        name: formData.name,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity),
        imageUrl: formData.imageUrl || '',
        createdAt: new Date().toISOString()
      };
      addToStorage(storageKeys.PRODUCTS, product);
      alert('Product added successfully!');
    }

    setFormData({ name: '', price: '', quantity: '', imageUrl: '' });
    setEditingProduct(null);
    setShowForm(false);
    loadProducts();
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      quantity: product.quantity.toString(),
      imageUrl: product.imageUrl || ''
    });
    setShowForm(true);
  };

  const handleDelete = (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteStorageItem(storageKeys.PRODUCTS, productId);
      loadProducts();
      alert('Product deleted successfully!');
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
    setFormData({ name: '', price: '', quantity: '', imageUrl: '' });
  };

  return (
    <Layout>
      <div className="farmer-products">
        <div className="page-header">
          <h1>My Products</h1>
          <button 
            className="btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add Product'}
          </button>
        </div>

        {showForm && (
          <div className="product-form-card">
            <h2>{editingProduct ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Product Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="price">Price (₹) *</label>
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="quantity">Quantity *</label>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="imageUrl">Product Image URL</label>
                <input
                  type="url"
                  id="imageUrl"
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleInputChange}
                  placeholder="Enter image URL"
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">
                  {editingProduct ? 'Update Product' : 'Add Product'}
                </button>
                <button type="button" className="btn-secondary" onClick={handleCancel}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <ProductGrid
          products={products}
          currentUser={currentUser}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </Layout>
  );
};

export default FarmerProducts;
