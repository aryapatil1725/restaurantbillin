import React from 'react';
import { Link, useLocation, Navigate } from 'react-router-dom';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
  const location = useLocation();
  const { orderId, orderData } = location.state || {};

  if (!orderId || !orderData) {
    return <Navigate to="/customer" replace />;
  }

  const estimatedTime = 25; // Default estimated time in minutes

  return (
    <div className="confirmation-container">
      <div className="confirmation-card">
        <div className="success-icon">
          <div className="checkmark">✓</div>
        </div>

        <h1 className="confirmation-title">Order Placed Successfully!</h1>
        <p className="confirmation-subtitle">Thank you for your order</p>

        <div className="order-details">
          <div className="detail-row">
            <span className="detail-label">Order ID</span>
            <span className="detail-value">#{orderId}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Customer Name</span>
            <span className="detail-value">{orderData.customer_name}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Phone</span>
            <span className="detail-value">{orderData.customer_phone}</span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Order Type</span>
            <span className="detail-value order-type">
              {orderData.order_type === 'dine-in' && '🍽️ Dine-in'}
              {orderData.order_type === 'takeaway' && '🥡 Takeaway'}
              {orderData.order_type === 'delivery' && '🚚 Delivery'}
              {orderData.order_type === 'dine-in' && orderData.table_number &&
                ` - Table ${orderData.table_number}`}
            </span>
          </div>

          <div className="detail-row">
            <span className="detail-label">Payment Method</span>
            <span className="detail-value">
              {orderData.payment_method === 'cash' && '💵 Cash'}
              {orderData.payment_method === 'card' && '💳 Card'}
              {orderData.payment_method === 'upi' && '📱 UPI'}
            </span>
          </div>

          <div className="divider"></div>

          <div className="detail-row total-row">
            <span className="detail-label">Total Amount</span>
            <span className="detail-value total-value">
              ₹{orderData.total_amount.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="estimated-time">
          <span className="time-icon">⏱️</span>
          <div className="time-info">
            <span className="time-label">Estimated Time</span>
            <span className="time-value">{estimatedTime} minutes</span>
          </div>
        </div>

        {orderData.special_instructions && (
          <div className="special-notes">
            <strong>Special Instructions:</strong>
            <p>{orderData.special_instructions}</p>
          </div>
        )}

        <div className="order-items-summary">
          <h3>Order Items</h3>
          {orderData.items.map((item, index) => (
            <div key={index} className="item-row">
              <span>{item.quantity}x Item</span>
              <span>₹{item.total_price.toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="confirmation-actions">
          <Link to="/customer" className="browse-more-btn">
            Browse More Items
          </Link>
        </div>

        <div className="confirmation-message">
          <p>🎉 Your order has been successfully placed!</p>
          <p>We'll start preparing it right away.</p>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
