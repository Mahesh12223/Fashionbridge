import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addProduct, updateProduct, deleteProduct } from '../redux/slices/productsSlice';
import { addToast } from '../redux/slices/uiSlice';
import {
  Plus,
  Edit2,
  Trash2,
  Package,
  Layers,
  Shirt,
  Tag,
  X,
  Check,
  Search
} from 'lucide-react';
import '../styles/admin.css';

export const AdminProductsPage = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.items);
  const user = useSelector((state) => state.auth.user);

  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [formData, setFormData] = useState({
    title: '',
    category: 'men',
    subCategory: 'Jackets & Outerwear',
    price: '',
    originalPrice: '',
    stockCount: 15,
    sizes: 'S, M, L, XL',
    colors: 'Navy, Charcoal, Black',
    imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
    description: '',
    material: '100% Premium Organic Cotton',
    careInstructions: 'Machine wash cold.'
  });

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setFormData({
      title: '',
      category: 'men',
      subCategory: 'Suits & Blazers',
      price: '',
      originalPrice: '',
      stockCount: 15,
      sizes: 'S, M, L, XL',
      colors: 'Navy, Charcoal, Black',
      imageUrl: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
      description: '',
      material: '100% Premium Organic Cotton',
      careInstructions: 'Machine wash cold.'
    });
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (prod) => {
    setEditingProduct(prod);
    setFormData({
      title: prod.title,
      category: prod.category,
      subCategory: prod.subCategory || '',
      price: prod.price,
      originalPrice: prod.originalPrice || prod.price,
      stockCount: prod.stockCount || 10,
      sizes: prod.sizes ? prod.sizes.join(', ') : 'S, M, L',
      colors: prod.colors ? prod.colors.join(', ') : 'Black',
      imageUrl: prod.images?.[0] || '',
      description: prod.description || '',
      material: prod.material || '',
      careInstructions: prod.careInstructions || ''
    });
    setIsModalOpen(true);
  };

  const handleDeleteProduct = async (id, title) => {
    if (window.confirm(`Are you sure you want to remove "${title}" from the store catalog?`)) {
      await dispatch(deleteProduct(id));
      dispatch(addToast({ message: `Product "${title}" deleted from catalog.`, type: 'info' }));
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.price) {
      dispatch(addToast({ message: 'Title and Price are required.', type: 'error' }));
      return;
    }

    const payload = {
      title: formData.title.trim(),
      category: formData.category,
      subCategory: formData.subCategory.trim(),
      price: Number(formData.price),
      originalPrice: Number(formData.originalPrice || formData.price),
      stockCount: Number(formData.stockCount || 10),
      inStock: Number(formData.stockCount || 10) > 0,
      sizes: formData.sizes.split(',').map((s) => s.trim()).filter(Boolean),
      colors: formData.colors.split(',').map((c) => c.trim()).filter(Boolean),
      images: [formData.imageUrl.trim()],
      description: formData.description.trim(),
      material: formData.material.trim(),
      careInstructions: formData.careInstructions.trim()
    };

    if (editingProduct) {
      await dispatch(updateProduct({ id: editingProduct.id, data: payload }));
      dispatch(addToast({ message: `Updated "${payload.title}" successfully!`, type: 'success' }));
    } else {
      await dispatch(addProduct(payload));
      dispatch(addToast({ message: `Created new apparel item "${payload.title}"!`, type: 'success' }));
    }

    setIsModalOpen(false);
  };

  const filteredList = products.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.subCategory?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const menCount = products.filter((p) => p.category === 'men').length;
  const womenCount = products.filter((p) => p.category === 'women').length;
  const kidsCount = products.filter((p) => p.category === 'kids').length;
  const accCount = products.filter((p) => p.category === 'accessories').length;

  return (
    <div className="admin-page">
      <div className="container">
        <div className="admin-header">
          <div>
            <span className="section-subtitle">Catalog Administration</span>
            <h1 className="admin-title">Apparel Inventory (CRUD)</h1>
          </div>
          <button className="btn btn-primary" onClick={handleOpenAddModal}>
            <Plus size={18} /> Add New Apparel Item
          </button>
        </div>

        <div className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              <Layers size={24} />
            </div>
            <div className="admin-stat-info">
              <h4>{products.length}</h4>
              <p>Total Products</p>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              <Shirt size={24} />
            </div>
            <div className="admin-stat-info">
              <h4>{menCount} Men / {womenCount} Women</h4>
              <p>Adult Apparel</p>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              <Tag size={24} />
            </div>
            <div className="admin-stat-info">
              <h4>{kidsCount}</h4>
              <p>Kids' Apparel</p>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="admin-stat-icon">
              <Package size={24} />
            </div>
            <div className="admin-stat-info">
              <h4>{accCount}</h4>
              <p>Accessories</p>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem' }}>
          <div className="search-input-box" style={{ maxWidth: '400px', flex: 1 }}>
            <Search className="search-icon" />
            <input
              type="text"
              placeholder="Filter items by title or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        <div className="admin-table-container">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Rating</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredList.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="admin-product-cell">
                      <img
                        src={item.images?.[0]}
                        alt={item.title}
                        className="admin-product-thumb"
                      />
                      <div>
                        <div className="admin-product-title">{item.title}</div>
                        <small style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem' }}>
                          {item.subCategory}
                        </small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-category">{item.category.toUpperCase()}</span>
                  </td>
                  <td>
                    <b>${item.price}</b>
                  </td>
                  <td>
                    <span className={`badge ${item.inStock ? 'badge-stock-in' : 'badge-stock-low'}`}>
                      {item.stockCount || 10} Units
                    </span>
                  </td>
                  <td>
                    ★ {item.rating} ({item.reviewCount || 0})
                  </td>
                  <td>
                    <div className="admin-table-actions" style={{ justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        className="admin-action-btn edit"
                        onClick={() => handleOpenEditModal(item)}
                        title="Edit product"
                      >
                        <Edit2 size={14} /> Edit
                      </button>
                      <button
                        type="button"
                        className="admin-action-btn delete"
                        onClick={() => handleDeleteProduct(item.id, item.title)}
                        title="Delete product"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {isModalOpen && (
          <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '650px', padding: '2rem' }}>
              <button className="modal-close-btn" onClick={() => setIsModalOpen(false)}>
                <X size={18} />
              </button>

              <h3 className="heading-serif" style={{ fontSize: '1.6rem', marginBottom: '1.5rem', color: 'var(--color-primary)' }}>
                {editingProduct ? 'Edit Apparel Product' : 'Add New Apparel Product'}
              </h3>

              <form onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label className="form-label">Product Title *</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Classic Trench Coat"
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="form-select"
                    >
                      <option value="men">Men</option>
                      <option value="women">Women</option>
                      <option value="kids">Kids</option>
                      <option value="accessories">Accessories</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Subcategory</label>
                    <input
                      type="text"
                      value={formData.subCategory}
                      onChange={(e) => setFormData({ ...formData, subCategory: e.target.value })}
                      placeholder="e.g. Suits & Blazers"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-row-3">
                  <div className="form-group">
                    <label className="form-label">Price ($) *</label>
                    <input
                      type="number"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="180"
                      className="form-input"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Original Price ($)</label>
                    <input
                      type="number"
                      value={formData.originalPrice}
                      onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                      placeholder="220"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Stock Count</label>
                    <input
                      type="number"
                      value={formData.stockCount}
                      onChange={(e) => setFormData({ ...formData, stockCount: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Sizes (comma separated)</label>
                    <input
                      type="text"
                      value={formData.sizes}
                      onChange={(e) => setFormData({ ...formData, sizes: e.target.value })}
                      placeholder="S, M, L, XL"
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Colors (comma separated)</label>
                    <input
                      type="text"
                      value={formData.colors}
                      onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
                      placeholder="Navy, Camel, Black"
                      className="form-input"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Apparel Image URL (Unsplash)</label>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    rows={3}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe tailoring, cut, and occasion..."
                    className="form-textarea"
                  />
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                    <Check size={16} /> {editingProduct ? 'Save Changes' : 'Create Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProductsPage;
