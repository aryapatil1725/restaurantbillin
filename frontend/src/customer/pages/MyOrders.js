import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { orderAPI } from '../../config/api';
import './MyOrders.css';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.id) {
      fetchMyOrders();
    }
  }, [user]);

  const fetchMyOrders = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getMyOrders(user.id);
      // Handle both response formats - direct array or paginated object
      const ordersData = Array.isArray(response.data) ? response.data : response.data.orders;
      setOrders(ordersData || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#ff9800',
      confirmed: '#2196f3',
      preparing: '#9c27b0',
      ready: '#4caf50',
      served: '#00bcd4',
      completed: '#8bc34a',
      cancelled: '#f44336'
    };
    return colors[status] || '#757575';
  };

  const getPaymentStatusColor = (status) => {
    const colors = {
      pending: '#ff9800',
      paid: '#4caf50',
      partially_paid: '#2196f3',
      refunded: '#f44336'
    };
    return colors[status] || '#757575';
  };

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <p>Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="my-orders-container">
      <div className="orders-header">
        <h1>My Orders</h1>
        <p>Track all your orders here</p>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders">
          <div className="no-orders-icon">📋</div>
          <h3>No Orders Yet</h3>
          <p>You haven't placed any orders yet. Start ordering from our menu!</p>
          <a href="/customer" className="browse-menu-btn">Browse Menu</a>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-card-header">
                <div className="order-id">
                  <h3>Order #{order.orderNumber || order._id.slice(-6)}</h3>
                  <p className="order-date">
                    {new Date(order.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                <div className="order-status-badges">
                  <span
                    className="status-badge"
                    style={{ backgroundColor: getStatusColor(order.status) }}
                  >
                    {order.status.toUpperCase()}
                  </span>
                  <span
                    className="payment-badge"
                    style={{ backgroundColor: getPaymentStatusColor(order.paymentStatus) }}
                  >
                    {order.paymentStatus.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="order-details">
                <div className="order-info">
                  <div className="info-item">
                    <span className="info-label">Type:</span>
                    <span className="info-value">{order.orderType}</span>
                  </div>
                  {order.tableNumber && (
                    <div className="info-item">
                      <span className="info-label">Table:</span>
                      <span className="info-value">#{order.tableNumber}</span>
                    </div>
                  )}
                </div>

                <div className="order-items">
                  <h4>Items:</h4>
                  <ul>
                    {Array.isArray(order.items) ? order.items.map((item, idx) => {
                      const itemName = typeof item.menuItem === 'object' && item.menuItem?.name
                        ? item.menuItem.name
                        : (typeof item.name === 'string' ? item.name : 'Unknown Item');
                      return (
                        <li key={idx}>
                          <span className="item-name">
                            {itemName} x {item.quantity || 0}
                          </span>
                          <span className="item-price">₹{item.subtotal || 0}</span>
                        </li>
                      );
                    }) : null}
                  </ul>
                </div>

                <div className="order-summary">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>₹{order.subtotal}</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax:</span>
                    <span>₹{order.tax}</span>
                  </div>
                  {order.deliveryFee > 0 && (
                    <div className="summary-row">
                      <span>Delivery Fee:</span>
                      <span>₹{order.deliveryFee}</span>
                    </div>
                  )}
                  <div className="summary-row total">
                    <span><strong>Total:</strong></span>
                    <span><strong>₹{order.total}</strong></span>
                  </div>
                </div>

                {order.specialInstructions && (
                  <div className="special-instructions">
                    <strong>Special Instructions:</strong>
                    <p>{order.specialInstructions}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrders;
