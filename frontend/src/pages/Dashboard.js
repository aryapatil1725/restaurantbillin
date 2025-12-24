import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import api from '../config/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    todayRevenue: 0,
    totalOrders: 0,
    activeTables: 0,
    menuItems: 0,
    pendingOrders: 0,
    lowStockItems: 0
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [popularItems, setPopularItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch stats, orders, and popular menu items
      const [statsRes, ordersRes, popularRes] = await Promise.all([
        api.get('/orders/stats'),
        api.get('/orders?limit=10'),
        api.get('/menu/popular')
      ]);

      // Process stats data
      const statsData = statsRes.data || {};
      setStats({
        todayRevenue: statsData.today?.revenue || 0,
        totalOrders: statsData.today?.orders || 0,
        activeTables: 0, // We'll need to implement this
        menuItems: 0, // We'll need to implement this
        pendingOrders: statsData.statusCounts?.pending || 0,
        lowStockItems: 0 // We'll need to implement this
      });

      // Process recent orders
      const ordersData = Array.isArray(ordersRes.data) ? ordersRes.data : ordersRes.data.orders || [];
      setRecentOrders(ordersData.slice(0, 5));

      // Process popular items
      const popularData = Array.isArray(popularRes.data) ? popularRes.data : [];
      setPopularItems(popularData.slice(0, 5));

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Set fallback data
      setStats({
        todayRevenue: 0,
        totalOrders: 0,
        activeTables: 0,
        menuItems: 31, // From our seed data
        pendingOrders: 0,
        lowStockItems: 0
      });
      setRecentOrders([]);
      setPopularItems([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="dashboard-container"><p>Loading...</p></div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome back! Here's what's happening at your restaurant today.</h1>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-header">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3>₹{stats.todayRevenue.toLocaleString()}</h3>
              <p>Today's Revenue</p>
            </div>
          </div>
          <div className="stat-footer">Goal: ₹50,000</div>
        </div>

        <div className="stat-card success">
          <div className="stat-header">
            <div className="stat-icon">📋</div>
            <div className="stat-content">
              <h3>{stats.totalOrders}</h3>
              <p>Total Orders</p>
            </div>
          </div>
          <div className="stat-footer">{stats.pendingOrders} pending</div>
        </div>

        <div className="stat-card warning">
          <div className="stat-header">
            <div className="stat-icon">🍽️</div>
            <div className="stat-content">
              <h3>{stats.activeTables}</h3>
              <p>Active Tables</p>
            </div>
          </div>
          <div className="stat-footer">Capacity: 75%</div>
        </div>

        <div className="stat-card info">
          <div className="stat-header">
            <div className="stat-icon">📖</div>
            <div className="stat-content">
              <h3>{stats.menuItems}</h3>
              <p>Menu Items</p>
            </div>
          </div>
          <div className="stat-footer">Across 6 categories</div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="activity-section">
        <div className="activity-card">
          <div className="activity-header">
            <h2>Recent Orders</h2>
            <span className="activity-badge">{recentOrders.length}</span>
          </div>
          <ul className="activity-list">
            {recentOrders.length > 0 ? (
              recentOrders.map((order) => (
                <li key={order._id} className="activity-item">
                  <div className="activity-info">
                    <h4>Order #{order.orderNumber || order._id?.slice(-6)}</h4>
                    <p>Table {order.tableNumber || 'N/A'} • {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className={`activity-status ${order.status}`}>
                      {order.status.toUpperCase()}
                    </span>
                    <span className="activity-price">₹{order.total}</span>
                  </div>
                </li>
              ))
            ) : (
              <li className="activity-item" style={{ textAlign: 'center', color: '#666' }}>
                <p>No orders yet today</p>
              </li>
            )}
          </ul>
        </div>

        <div className="activity-card">
          <div className="activity-header">
            <h2>Popular Items</h2>
            <span className="activity-badge" style={{ backgroundColor: '#9c27b0' }}>
              {popularItems.length}
            </span>
          </div>
          <ul className="activity-list">
            {popularItems.length > 0 ? (
              popularItems.map((item, index) => (
                <li key={item._id || item.id || index} className="activity-item">
                  <div className="activity-info">
                    <h4>
                      <span style={{ marginRight: '8px' }}>#{index + 1}</span>
                      {item.name}
                    </h4>
                    <p>
                      {item.category?.name || item.category || 'Menu Item'} 
                      {item.isPopular && ' ⭐'}
                    </p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className="activity-price">₹{item.price}</span>
                    {item.dietary?.includes('vegetarian') && (
                      <span style={{ fontSize: '12px' }}>🟢</span>
                    )}
                  </div>
                </li>
              ))
            ) : (
              <li className="activity-item" style={{ textAlign: 'center', color: '#666' }}>
                <p>Loading popular items...</p>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;