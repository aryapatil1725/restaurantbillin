import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './CustomerSidebar.css';

const CustomerSidebar = ({ mobileOpen, onClose }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/customer', label: 'Menu', icon: '🍽️', section: 'Order' },
    { path: '/customer/cart', label: 'My Cart', icon: '🛒', section: 'Order' },
    { path: '/customer/my-orders', label: 'My Orders', icon: '📋', section: 'History' },
  ];

  const sections = [...new Set(menuItems.map(item => item.section))];

  const handleMenuClick = () => {
    // Only close sidebar on mobile
    if (window.innerWidth <= 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Sidebar */}
      <div className={`sidebar ${mobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">🍴</div>
          <div className="sidebar-title">
            <h2>Delicious Bites</h2>
            <p>Customer Portal</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          {sections.map((section) => (
            <div key={section} className="nav-section">
              <div className="nav-section-title">{section}</div>
              {menuItems
                .filter(item => item.section === section)
                .map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
                    onClick={handleMenuClick}
                  >
                    <span className="nav-icon">{item.icon}</span>
                    <span>{item.label}</span>
                  </Link>
                ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="customer-info-card">
            <div className="info-icon">ℹ️</div>
            <div className="info-content">
              <h4>Need Help?</h4>
              <p>Call us at +91 98765 43210</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomerSidebar;
