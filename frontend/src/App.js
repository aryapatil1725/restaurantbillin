import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import Menu from './pages/Menu';
import Orders from './pages/Orders';
import Billing from './pages/Billing';
import Inventory from './pages/Inventory';
import Login from './pages/Login';

// Customer Components
import CustomerLayout from './customer/components/CustomerLayout';
import UserMenu from './customer/pages/UserMenu';
import Cart from './customer/pages/Cart';
import Checkout from './customer/pages/Checkout';
import OrderConfirmation from './customer/pages/OrderConfirmation';
import MyOrders from './customer/pages/MyOrders';
import { CartProvider } from './customer/context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';

import './App.css';

function App() {
  const [mobileOpen, setMobileOpen] = useState(true);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleDrawerClose = () => {
    setMobileOpen(false);
  };

  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <AppRoutes mobileOpen={mobileOpen} onDrawerToggle={handleDrawerToggle} onDrawerClose={handleDrawerClose} />
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

function AppRoutes({ mobileOpen, onDrawerToggle, onDrawerClose }) {
  const { isAuthenticated, isAdmin, isStaff, loading, user } = useAuth();

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Unified Login Route */}
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            // Redirect based on role if already authenticated
            (isAdmin || isStaff) ? <Navigate to="/" replace /> : <Navigate to="/customer" replace />
          ) : (
            <Login />
          )
        }
      />

      {/* Customer Routes - Protected */}
      <Route path="/customer" element={
        isAuthenticated && user?.role === 'customer' ? (
          <CustomerLayout />
        ) : (
          <Navigate to="/login" replace />
        )
      }>
        <Route index element={<UserMenu />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order-confirmation" element={<OrderConfirmation />} />
        <Route path="my-orders" element={<MyOrders />} />
      </Route>

      {/* Admin Routes - Protected */}
      <Route path="/*" element={
        isAuthenticated && (isAdmin || isStaff) ? (
          <div className="app">
            <Sidebar mobileOpen={mobileOpen} onClose={onDrawerClose} />
            <div className={`app-main ${!mobileOpen ? 'sidebar-closed' : ''}`}>
              <Header onMenuToggle={onDrawerToggle} />
              <main className="app-content">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/menu" element={<Menu />} />
                  <Route path="/orders" element={<Orders />} />
                  <Route path="/billing" element={<Billing />} />
                  <Route path="/inventory" element={<Inventory />} />
                </Routes>
              </main>
            </div>
          </div>
        ) : (
          <Navigate to="/login" replace />
        )
      } />
    </Routes>
  );
}

export default App;
