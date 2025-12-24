import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import CustomerSidebar from './CustomerSidebar';
import CustomerHeader from './CustomerHeader';
import './CustomerLayout.css';

const CustomerLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(true);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleDrawerClose = () => {
    setMobileOpen(false);
  };

  return (
    <div className="customer-app">
      <CustomerSidebar mobileOpen={mobileOpen} onClose={handleDrawerClose} />

      <div className={`customer-app-main ${!mobileOpen ? 'sidebar-closed' : ''}`}>
        <CustomerHeader onMenuToggle={handleDrawerToggle} />

        <main className="customer-app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default CustomerLayout;
