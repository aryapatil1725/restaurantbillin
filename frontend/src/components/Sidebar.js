import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ mobileOpen, onClose }) => {
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '📊', section: 'Main' },
    { path: '/menu', label: 'Menu', icon: '📖', section: 'Main' },
    { path: '/orders', label: 'Orders', icon: '📋', section: 'Main' },
    { path: '/billing', label: 'Billing', icon: '💰', section: 'Operations' },
    { path: '/inventory', label: 'Inventory', icon: '📦', section: 'Operations' },
    { path: '/customer', label: 'Customer View', icon: '👥', section: 'Customer', external: true },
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
            <h2>RestroBit</h2>
            <p>Restaurant POS</p>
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
          <div className="user-profile">
            <div className="user-avatar">A</div>
            <div className="user-info">
              <h4>Admin User</h4>
              <p>admin@restrobit.com</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;