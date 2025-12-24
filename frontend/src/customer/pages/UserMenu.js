import React, { useState, useEffect, useContext } from 'react';
import { menuAPI } from '../../config/api';
import { CartContext } from '../context/CartContext';
import './UserMenu.css';

const UserMenu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterVeg, setFilterVeg] = useState(false);
  const [loading, setLoading] = useState(true);
  const { addToCart, cart, updateQuantity } = useContext(CartContext);
  const [addedItems, setAddedItems] = useState({});

  useEffect(() => {
    fetchMenuItems();
    fetchCategories();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const response = await menuAPI.getMenuItems();
      const availableItems = response.data.filter(item => item.isAvailable);
      setMenuItems(availableItems);
      setLoading(false);
    } catch (error) {
      console.log('Error fetching menu items:', error);
      // Dummy data with images
      const dummyItems = [
        {
          _id: '1',
          name: 'Butter Chicken',
          description: 'Tender chicken pieces cooked in a creamy tomato-based sauce with aromatic spices and butter.',
          price: 320,
          category: { _id: 'cat1', name: 'Main Course' },
          isAvailable: true,
          isPopular: true,
          preparationTime: 25,
          dietary: [],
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
          dietary: [],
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
      setMenuItems(dummyItems);
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await menuAPI.getCategories();
      setCategories([{ _id: 'all', name: 'All' }, ...response.data]);
    } catch (error) {
      console.log('Error fetching categories:', error);
      const dummyCategories = [
        { _id: 'all', name: 'All' },
        { _id: 'cat1', name: 'Main Course' },
        { _id: 'cat2', name: 'Starter' },
        { _id: 'cat3', name: 'Dal' },
        { _id: 'cat4', name: 'Bread' },
        { _id: 'cat5', name: 'Beverages' },
        { _id: 'cat6', name: 'Dessert' }
      ];
      setCategories(dummyCategories);
    }
  };

  const getCartItemQuantity = (itemId) => {
    const cartItem = cart.find(item => item._id === itemId);
    return cartItem ? cartItem.quantity : 0;
  };

  const handleAddToCart = (item) => {
    addToCart(item);
    setAddedItems(prev => ({ ...prev, [item._id]: true }));

    setTimeout(() => {
      setAddedItems(prev => ({ ...prev, [item._id]: false }));
    }, 1000);
  };

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || 
                         selectedCategory === 'All' || 
                         (item.category && (item.category._id === selectedCategory || item.category.name === selectedCategory));
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesVeg = !filterVeg || item.dietary.includes('vegetarian');

    return matchesCategory && matchesSearch && matchesVeg;
  });

  if (loading) {
    return <div className="loading-container">Loading menu...</div>;
  }

  return (
    <div className="user-menu-container">
      <div className="menu-hero">
        <h1 className="menu-title">Our Menu</h1>
        <p className="menu-subtitle">Delicious food, made with love</p>
      </div>

      <div className="menu-controls">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search dishes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <label className="veg-filter">
          <input
            type="checkbox"
            checked={filterVeg}
            onChange={(e) => setFilterVeg(e.target.checked)}
          />
          <span className="veg-icon">🥬</span>
          <span>Vegetarian Only</span>
        </label>
      </div>

      <div className="category-tabs">
        {categories.map(category => (
          <button
            key={category._id || category}
            className={`category-tab ${selectedCategory === (category._id || category) ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category._id || category)}
          >
            {category.name || category}
          </button>
        ))}
      </div>

      <div className="menu-grid">
        {filteredItems.map(item => (
          <div key={item._id} className="menu-card">
            {item.isPopular && <span className="popular-badge">⭐ Popular</span>}
            {item.image && (
              <div className="menu-item-image">
                <img src={item.image} alt={item.name} />
              </div>
            )}

            <div className="menu-card-header">
              <div className="menu-item-info">
                <h3 className="menu-item-name">
                  {item.dietary.includes('vegetarian') ? (
                    <span className="veg-indicator">🟢</span>
                  ) : (
                    <span className="non-veg-indicator">🔴</span>
                  )}
                  {item.name}
                </h3>
                <p className="menu-item-description">{item.description}</p>
                {item.spiceLevel > 0 && (
                  <div className="spice-level">
                    {'🌶️'.repeat(item.spiceLevel)}
                  </div>
                )}
              </div>
            </div>

            <div className="menu-card-footer">
              <div className="price-section">
                <span className="price">₹{item.price}</span>
                {item.preparationTime && (
                  <span className="prep-time">⏱️ {item.preparationTime} min</span>
                )}
              </div>

              <div className="cart-controls">
                {getCartItemQuantity(item._id) > 0 && (
                  <div className="cart-item-counter">
                    <span className="counter-label">In Cart:</span>
                    <div className="counter-controls">
                      <button 
                        className="counter-btn"
                        onClick={() => updateQuantity(item._id, getCartItemQuantity(item._id) - 1)}
                      >
                        -
                      </button>
                      <span className="counter-value">{getCartItemQuantity(item._id)}</span>
                      <button 
                        className="counter-btn"
                        onClick={() => updateQuantity(item._id, getCartItemQuantity(item._id) + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}
                <button
                  className={`add-to-cart-btn ${addedItems[item._id] ? 'added' : ''}`}
                  onClick={() => handleAddToCart(item)}
                >
                  {addedItems[item._id] ? '✓ Added' : (getCartItemQuantity(item._id) > 0 ? 'Add More' : '+ Add')}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="no-items">
          <p>No items found</p>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
