import React, { useState, useEffect } from 'react';
import './Orders.css';
import { orderAPI } from '../config/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [formData, setFormData] = useState({
    tableNumber: '',
    customerName: '',
    items: '',
    notes: ''
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await orderAPI.getOrders();
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'preparing').length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || o.amount || 0), 0);

  const filteredOrders = orders.filter(order =>
    (order.orderNumber?.toString().includes(searchTerm) || order._id?.toString().includes(searchTerm)) ||
    (order.tableNumber?.toString().includes(searchTerm))
  );

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Creating order:', formData);
    setShowModal(false);
    setFormData({ tableNumber: '', customerName: '', items: '', notes: '' });
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setShowViewModal(true);
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const response = await orderAPI.updateOrderStatus(orderId, newStatus);
      // Update the order in the list
      setOrders(orders.map(o => o._id === orderId ? response.data : o));
      // Update selected order if it's the one being viewed
      if (selectedOrder && selectedOrder._id === orderId) {
        setSelectedOrder(response.data);
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Failed to update order status');
    }
  };

  const handleGenerateBill = (order) => {
    // Close modal and navigate to billing page with order data
    setShowViewModal(false);
    window.location.href = `/billing?orderId=${order._id}`;
  };

  return (
    <div className="orders-container">
      <div className="orders-header">
        <h1>Orders Management</h1>
        <p>Track and manage all restaurant orders in real-time</p>
      </div>

      {/* Stats Grid */}
      <div className="orders-stats-grid">
        <div className="order-stat-card primary">
          <div className="stat-header">
            <div className="stat-icon">🍽️</div>
            <div className="stat-content">
              <h3>{totalOrders}</h3>
              <p>Total Orders</p>
            </div>
          </div>
        </div>

        <div className="order-stat-card warning">
          <div className="stat-header">
            <div className="stat-icon">⏳</div>
            <div className="stat-content">
              <h3>{pendingOrders}</h3>
              <p>Pending Orders</p>
            </div>
          </div>
        </div>

        <div className="order-stat-card success">
          <div className="stat-header">
            <div className="stat-icon">✓</div>
            <div className="stat-content">
              <h3>{completedOrders}</h3>
              <p>Completed Orders</p>
            </div>
          </div>
        </div>

        <div className="order-stat-card info">
          <div className="stat-header">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3>₹{totalRevenue.toLocaleString()}</h3>
              <p>Total Revenue</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Actions */}
      <div className="orders-actions">
        <div className="search-box">
          <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            className="search-input"
            placeholder="Search orders..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="create-order-btn" onClick={() => setShowModal(true)}>
          <span>+</span> Create Order
        </button>
      </div>

      {/* Orders Table */}
      <div className="orders-table-container">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Table</th>
              <th>Items</th>
              <th>Total Amount</th>
              <th>Status</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td>
                  <span className="order-id">#{order.id}</span>
                </td>
                <td>
                  <div className="order-table-badge" style={{
                    backgroundColor: 'rgba(33, 150, 243, 0.1)',
                    color: '#2196f3'
                  }}>
                    <span className="table-icon-small">🍽️</span>
                    Table {order.table}
                  </div>
                </td>
                <td>{Array.isArray(order.items) ? order.items.length : 0} items</td>
                <td>
                  <span className="order-amount">₹{order.amount}</span>
                </td>
                <td>
                  <span className={`order-status-badge ${order.status}`}>
                    {order.status}
                  </span>
                </td>
                <td>{order.time}</td>
                <td>
                  <div className="order-actions-cell">
                    <button className="order-action-btn view" onClick={() => handleViewOrder(order)}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                      View
                    </button>
                    {(order.status === 'completed' || order.status === 'served') && (
                      <button className="order-action-btn bill" onClick={() => handleGenerateBill(order)}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                          <line x1="9" y1="9" x2="15" y2="9"/>
                          <line x1="9" y1="15" x2="15" y2="15"/>
                        </svg>
                        Bill
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Order Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create New Order</h2>
              <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Table Number</label>
                <input
                  type="number"
                  name="tableNumber"
                  value={formData.tableNumber}
                  onChange={handleInputChange}
                  placeholder="Enter table number"
                  required
                />
              </div>
              <div className="form-group">
                <label>Customer Name (Optional)</label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleInputChange}
                  placeholder="Enter customer name"
                />
              </div>
              <div className="form-group">
                <label>Items</label>
                <textarea
                  name="items"
                  value={formData.items}
                  onChange={handleInputChange}
                  placeholder="Enter items (e.g., 2x Burger, 1x Pizza)"
                  rows="4"
                  required
                />
              </div>
              <div className="form-group">
                <label>Notes (Optional)</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Special instructions or notes"
                  rows="2"
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Order Modal */}
      {showViewModal && selectedOrder && (
        <div className="modal-overlay" onClick={() => setShowViewModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Order Details</h2>
              <button className="modal-close" onClick={() => setShowViewModal(false)}>×</button>
            </div>
            <div className="order-details-content">
              <div className="detail-row">
                <span className="detail-label">Order ID:</span>
                <span className="detail-value">#{selectedOrder.orderNumber || selectedOrder._id}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Table:</span>
                <span className="detail-value">{selectedOrder.tableNumber || selectedOrder.table || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Customer:</span>
                <span className="detail-value">{selectedOrder.customerInfo?.name || selectedOrder.customerName || 'N/A'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Status:</span>
                <select
                  className="status-select"
                  value={selectedOrder.status}
                  onChange={(e) => handleStatusChange(selectedOrder._id, e.target.value)}
                  style={{
                    padding: '0.5rem',
                    borderRadius: '4px',
                    border: '1px solid #ddd',
                    fontSize: '0.9rem',
                    cursor: 'pointer'
                  }}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="preparing">Preparing</option>
                  <option value="ready">Ready</option>
                  <option value="served">Served</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div className="detail-row">
                <span className="detail-label">Order Type:</span>
                <span className="detail-value">{selectedOrder.orderType || 'N/A'}</span>
              </div>

              <div className="items-section">
                <h3>Items:</h3>
                {Array.isArray(selectedOrder.items) && selectedOrder.items.length > 0 ? (
                  <ul className="items-list">
                    {selectedOrder.items.map((item, idx) => (
                      <li key={idx} className="item-detail">
                        <span className="item-name">
                          {item.menuItem?.name || item.name || 'Unknown Item'}
                        </span>
                        <span className="item-quantity">x{item.quantity || 0}</span>
                        <span className="item-price">₹{item.subtotal || (item.price * item.quantity) || 0}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No items</p>
                )}
              </div>

              <div className="order-summary">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>₹{selectedOrder.subtotal || 0}</span>
                </div>
                <div className="summary-row">
                  <span>Tax:</span>
                  <span>₹{selectedOrder.tax || 0}</span>
                </div>
                {selectedOrder.deliveryFee > 0 && (
                  <div className="summary-row">
                    <span>Delivery Fee:</span>
                    <span>₹{selectedOrder.deliveryFee}</span>
                  </div>
                )}
                <div className="summary-row total">
                  <strong>Total:</strong>
                  <strong>₹{selectedOrder.total || selectedOrder.amount || 0}</strong>
                </div>
              </div>

              {selectedOrder.specialInstructions && (
                <div className="special-instructions">
                  <strong>Special Instructions:</strong>
                  <p>{selectedOrder.specialInstructions}</p>
                </div>
              )}

              <div className="modal-actions" style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                <button
                  className="btn-primary"
                  onClick={() => handleGenerateBill(selectedOrder)}
                  style={{
                    flex: 1,
                    padding: '0.75rem 1.5rem',
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: 'white',
                    background: 'linear-gradient(135deg, #667eea, #764ba2)',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                >
                  Generate Bill
                </button>
                <button
                  className="btn-secondary"
                  onClick={() => setShowViewModal(false)}
                  style={{
                    flex: 1,
                    padding: '0.75rem 1.5rem',
                    fontSize: '1rem',
                    fontWeight: '600',
                    color: '#667eea',
                    background: 'white',
                    border: '2px solid #667eea',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;