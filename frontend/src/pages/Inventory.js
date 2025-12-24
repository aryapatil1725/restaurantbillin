import React, { useState, useEffect } from 'react';
import './Inventory.css';
import { inventoryAPI } from '../config/api';

const Inventory = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    quantity: '',
    unit: '',
    price: '',
    reorderLevel: ''
  });

  const categories = ['Vegetables', 'Meat', 'Grains', 'Pantry', 'Dairy'];
  const units = ['kg', 'L', 'dozen', 'pieces', 'grams'];

  useEffect(() => {
    fetchInventory();
  }, []);

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const response = await inventoryAPI.getInventory();
      setItems(response.data);
    } catch (error) {
      console.error('Error fetching inventory:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalItems = items.length;
  const inStock = items.filter(i => i.currentStock >= i.minStock).length;
  const lowStock = items.filter(i => i.currentStock < i.minStock).length;
  const totalValue = items.reduce((sum, i) => sum + (i.currentStock * i.unitPrice), 0);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        category: item.category,
        quantity: item.currentStock,
        unit: item.unit,
        price: item.unitPrice,
        reorderLevel: item.minStock || 10
      });
    } else {
      setEditingItem(null);
      setFormData({
        name: '',
        category: '',
        quantity: '',
        unit: '',
        price: '',
        reorderLevel: ''
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingItem(null);
  };

  const handleSubmit = async () => {
    try {
      const itemData = {
        name: formData.name,
        category: formData.category,
        currentStock: parseInt(formData.quantity),
        unit: formData.unit,
        unitPrice: parseFloat(formData.price),
        minStock: parseInt(formData.reorderLevel) || 10,
        maxStock: parseInt(formData.quantity) * 2,
        reorderPoint: parseInt(formData.reorderLevel) || 10
      };

      if (editingItem) {
        await inventoryAPI.updateInventoryItem(editingItem._id, itemData);
      } else {
        await inventoryAPI.createInventoryItem(itemData);
      }

      await fetchInventory();
      handleCloseModal();
    } catch (error) {
      console.error('Error saving inventory item:', error);
      alert('Failed to save inventory item. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await inventoryAPI.deleteInventoryItem(id);
        await fetchInventory();
      } catch (error) {
        console.error('Error deleting inventory item:', error);
        alert('Failed to delete item. Please try again.');
      }
    }
  };

  return (
    <div className="inventory-container">
      <div className="inventory-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1>Inventory Management</h1>
          <p>Track and manage your restaurant's inventory items</p>
        </div>
        <button className="add-item-btn" onClick={() => handleOpenModal()}>
          <span>+</span> Add Item
        </button>
      </div>

      {/* Stats Grid */}
      <div className="inventory-stats-grid">
        <div className="inventory-stat-card primary">
          <div className="stat-header">
            <div className="stat-icon">📦</div>
            <div className="stat-content">
              <h3>{totalItems}</h3>
              <p>Total Items</p>
            </div>
          </div>
        </div>

        <div className="inventory-stat-card success">
          <div className="stat-header">
            <div className="stat-icon">✓</div>
            <div className="stat-content">
              <h3>{inStock}</h3>
              <p>In Stock</p>
            </div>
          </div>
        </div>

        <div className="inventory-stat-card warning">
          <div className="stat-header">
            <div className="stat-icon">⚠️</div>
            <div className="stat-content">
              <h3>{lowStock}</h3>
              <p>Low Stock</p>
            </div>
          </div>
        </div>

        <div className="inventory-stat-card info">
          <div className="stat-header">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3>₹{totalValue.toLocaleString()}</h3>
              <p>Total Value</p>
            </div>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="inventory-table-container">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Unit Price</th>
              <th>Total Value</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => {
              const status = item.currentStock >= item.minStock ? 'In Stock' : 'Low Stock';
              return (
              <tr key={item._id}>
                <td>
                  <span className="item-name">{item.name}</span>
                </td>
                <td>
                  <span className="category-badge">{item.category}</span>
                </td>
                <td>
                  {item.currentStock} {item.unit}
                </td>
                <td>₹{item.unitPrice}</td>
                <td>₹{item.currentStock * item.unitPrice}</td>
                <td>
                  <span className={`stock-status-badge ${status.toLowerCase().replace(' ', '-')}`}>
                    {status}
                  </span>
                </td>
                <td>
                  <div className="action-btns">
                    <button className="action-icon-btn" onClick={() => handleOpenModal(item)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                      </svg>
                    </button>
                    <button className="action-icon-btn delete" onClick={() => handleDelete(item._id)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            );
            })}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                {editingItem ? 'Edit Inventory Item' : 'Add New Inventory Item'}
              </h2>
            </div>

            <div className="modal-content">
              <div className="form-group">
                <label className="form-label">Item Name</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter item name"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-select"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Quantity</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Unit</label>
                  <select
                    className="form-select"
                    value={formData.unit}
                    onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  >
                    <option value="">Select unit</option>
                    {units.map((unit) => (
                      <option key={unit} value={unit}>{unit}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label className="form-label">Unit Price (₹)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="0"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Reorder Level</label>
                  <input
                    type="number"
                    className="form-input"
                    value={formData.reorderLevel}
                    onChange={(e) => setFormData({ ...formData, reorderLevel: e.target.value })}
                    placeholder="10"
                  />
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn-cancel" onClick={handleCloseModal}>
                Cancel
              </button>
              <button className="btn-submit" onClick={handleSubmit}>
                {editingItem ? 'Update Item' : 'Add Item'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;