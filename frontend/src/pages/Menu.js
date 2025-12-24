import React, { useState, useEffect } from 'react';
import './Menu.css';
import { menuAPI } from '../config/api';

// Dummy data as fallback
const dummyMenuItems = [
  {
    _id: '1',
    name: 'Butter Chicken',
    description: 'Tender chicken pieces cooked in a creamy tomato-based sauce with aromatic spices and butter.',
    price: 320,
    category: { _id: 'cat1', name: 'Main Course' },
    isAvailable: true,
    isPopular: true,
    preparationTime: 25,
    image: 'https://images.unsplash.com/photo-1603894584473-38fc46127af6?w=400&h=300&fit=crop'
  },
  {
    _id: '2',
    name: 'Paneer Tikka',
    description: 'Marinated cottage cheese cubes grilled in a tandoor with special spices and herbs.',
    price: 280,
    category: { _id: 'cat2', name: 'Starter' },
    isAvailable: true,
    isPopular: true,
    preparationTime: 20,
    dietary: ['vegetarian'],
    image: 'https://images.unsplash.com/photo-1562977940-b44f578d5a6d?w=400&h=300&fit=crop'
  },
  {
    _id: '3',
    name: 'Dal Makhani',
    description: 'Slow-cooked black lentils and kidney beans in a creamy, buttery tomato sauce.',
    price: 220,
    category: { _id: 'cat3', name: 'Dal' },
    isAvailable: true,
    isPopular: false,
    preparationTime: 15,
    dietary: ['vegetarian', 'gluten-free'],
    image: 'https://images.unsplash.com/photo-1541010749608-3677add40798?w=400&h=300&fit=crop'
  },
  {
    _id: '4',
    name: 'Garlic Naan',
    description: 'Soft and fluffy leavened bread topped with freshly minced garlic and butter.',
    price: 60,
    category: { _id: 'cat4', name: 'Bread' },
    isAvailable: true,
    isPopular: false,
    preparationTime: 5,
    dietary: ['vegetarian'],
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop'
  },
  {
    _id: '5',
    name: 'Mango Lassi',
    description: 'Refreshing yogurt-based drink blended with sweet mango pulp and a hint of cardamom.',
    price: 120,
    category: { _id: 'cat5', name: 'Beverages' },
    isAvailable: true,
    isPopular: false,
    preparationTime: 5,
    dietary: ['vegetarian', 'gluten-free'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=300&fit=crop'
  },
  {
    _id: '6',
    name: 'Gulab Jamun',
    description: 'Soft milk dumplings soaked in rose-flavored sugar syrup, served warm.',
    price: 80,
    category: { _id: 'cat6', name: 'Dessert' },
    isAvailable: true,
    isPopular: false,
    preparationTime: 5,
    dietary: ['vegetarian'],
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop'
  },
  {
    _id: '7',
    name: 'Chicken Biryani',
    description: 'Fragrant basmati rice layered with spiced chicken, herbs, and aromatic spices.',
    price: 350,
    category: { _id: 'cat1', name: 'Main Course' },
    isAvailable: true,
    isPopular: true,
    preparationTime: 30,
    image: 'https://images.unsplash.com/photo-1563379091339-03246963d256?w=400&h=300&fit=crop'
  },
  {
    _id: '8',
    name: 'Vegetable Samosa',
    description: 'Crispy fried pastry filled with spiced potatoes, peas, and aromatic herbs.',
    price: 90,
    category: { _id: 'cat2', name: 'Starter' },
    isAvailable: true,
    isPopular: false,
    preparationTime: 10,
    dietary: ['vegetarian'],
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=400&h=300&fit=crop'
  },
  {
    _id: '9',
    name: 'Tandoori Roti',
    description: 'Whole wheat flatbread cooked in a traditional clay oven (tandoor).',
    price: 40,
    category: { _id: 'cat4', name: 'Bread' },
    isAvailable: true,
    isPopular: false,
    preparationTime: 5,
    dietary: ['vegetarian', 'gluten-free'],
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop'
  }
];

const dummyCategories = [
  { _id: 'cat1', name: 'Main Course' },
  { _id: 'cat2', name: 'Starter' },
  { _id: 'cat3', name: 'Dal' },
  { _id: 'cat4', name: 'Bread' },
  { _id: 'cat5', name: 'Beverages' },
  { _id: 'cat6', name: 'Dessert' }
];

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
    isAvailable: true,
    isPopular: false,
    preparationTime: 15,
    image: ''
  });

  useEffect(() => {
    fetchMenuItems();
    fetchCategories();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const response = await menuAPI.getMenuItems();
      setMenuItems(response.data);
    } catch (error) {
      console.log('Backend not available, using dummy data');
      setMenuItems(dummyMenuItems);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await menuAPI.getCategories();
      setCategories(response.data);
    } catch (error) {
      console.log('Backend not available, using dummy categories');
      setCategories(dummyCategories);
    }
  };

  const handleOpen = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        description: item.description,
        price: item.price,
        category: item.category?._id || item.category,
        isAvailable: item.isAvailable,
        isPopular: item.isPopular,
        preparationTime: item.preparationTime,
        image: item.image || ''
      });
    } else {
      setEditingItem(null);
      setFormData({
        name: '',
        description: '',
        price: '',
        category: '',
        isAvailable: true,
        isPopular: false,
        preparationTime: 15,
        image: ''
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingItem(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      category: '',
      isAvailable: true,
      isPopular: false,
      preparationTime: 15
    });
  };

  const handleSubmit = async () => {
    try {
      if (editingItem) {
        await menuAPI.updateMenuItem(editingItem._id, formData);
      } else {
        await menuAPI.createMenuItem(formData);
      }
      fetchMenuItems();
      handleClose();
    } catch (error) {
      console.error('Error saving menu item:', error);
      alert('Error saving menu item. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this menu item?')) {
      try {
        await menuAPI.deleteMenuItem(id);
        fetchMenuItems();
      } catch (error) {
        console.error('Error deleting menu item:', error);
        alert('Error deleting menu item. Please try again.');
      }
    }
  };

  if (loading) {
    return (
      <div className="menu-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading menu items...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="menu-container">
      <div className="menu-header">
        <div className="menu-title-section">
          <h1>Menu Management</h1>
          <p>Manage your restaurant's menu items and categories</p>
        </div>
        <div className="header-actions">
          <select className="filter-select" value={formData.category} onChange={(e) => fetchMenuItems(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category._id} value={category._id}>
                {category.name}
              </option>
            ))}
          </select>
          <button className="add-item-btn" onClick={() => handleOpen()}>
            <span>+</span> Add New Item
          </button>
        </div>
      </div>

      <div className="menu-grid">
        {menuItems.map((item) => (
          <div className="menu-card" key={item._id}>
            <div className="menu-card-inner">
              {/* Action Buttons */}
              <div className="card-actions">
                <button className="action-btn" onClick={() => handleOpen(item)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
                <button className="action-btn delete-btn" onClick={() => handleDelete(item._id)}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                  </svg>
                </button>
              </div>

              {/* Status Badge */}
              <div className="card-status">
                <span className={`status-badge ${item.isAvailable ? 'available' : 'unavailable'}`}>
                  {item.isAvailable ? 'Available' : 'Unavailable'}
                </span>
                {item.isPopular && (
                  <span className="popular-badge">⭐ Popular</span>
                )}
              </div>

              {/* Image Area */}
              {item.image && (
                <div className="card-image">
                  <img src={item.image} alt={item.name} />
                </div>
              )}

              {/* Content */}
              <div className="card-content">
                <div className="card-category">
                  {typeof item.category === 'object' ? item.category.name : item.category}
                </div>
                <div className="card-name">{item.name}</div>
                <div className="card-description">{item.description}</div>
                <div className="card-details">
                  <span className="prep-time">⏱️ {item.preparationTime} min</span>
                  {item.dietary && item.dietary.includes('vegetarian') && (
                    <span className="dietary-badge veg">🟢 Veg</span>
                  )}
                  {item.dietary && !item.dietary.includes('vegetarian') && (
                    <span className="dietary-badge non-veg">🔴 Non-Veg</span>
                  )}
                  {item.spiceLevel > 0 && (
                    <div className="spice-level">
                      {'🌶️'.repeat(item.spiceLevel)}
                    </div>
                  )}
                </div>
                <div className="card-price-section">
                  <span className="price-label">Price</span>
                  <span className="price-amount">₹{item.price}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {open && (
        <div className="modal-overlay" onClick={handleClose}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="modal-title">
                {editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}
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
                <label className="form-label">Description</label>
                <textarea
                  className="form-textarea"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Enter description"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Price</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="Enter price"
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
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Preparation Time (minutes)</label>
                <input
                  type="number"
                  className="form-input"
                  value={formData.preparationTime}
                  onChange={(e) => setFormData({ ...formData, preparationTime: e.target.value })}
                  placeholder="Enter preparation time"
                  min="1"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.image || ''}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://example.com/image.jpg or leave empty for default"
                />
                <small style={{ color: '#666', fontSize: '12px', marginTop: '4px', display: 'block' }}>
                  Optional: Enter image URL or leave empty for default icon
                </small>
              </div>

              <div className="form-group">
                <label className="form-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.isAvailable}
                    onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                  />
                  <span>Available for ordering</span>
                </label>
              </div>

              <div className="form-group">
                <label className="form-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.isPopular}
                    onChange={(e) => setFormData({ ...formData, isPopular: e.target.checked })}
                  />
                  <span>Mark as popular item</span>
                </label>
              </div>
            </div>

            <div className="modal-actions">
              <button className="btn-cancel" onClick={handleClose}>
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

export default Menu;