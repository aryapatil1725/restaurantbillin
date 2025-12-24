import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import './Billing.css';
import { billAPI, orderAPI } from '../config/api';

const Billing = () => {
  const [bills, setBills] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showInvoice, setShowInvoice] = useState(false);
  const [showGenerateBillModal, setShowGenerateBillModal] = useState(false);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    const orderId = searchParams.get('orderId');
    if (orderId && orders.length > 0) {
      const order = orders.find(o => o._id === orderId);
      if (order) {
        handleGenerateBillForOrder(order);
      }
    }
  }, [searchParams, orders]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [billsRes, ordersRes] = await Promise.all([
        billAPI.getBills(),
        orderAPI.getOrders()
      ]);
      // Handle both response formats - direct array or paginated object
      const billsData = Array.isArray(billsRes.data) ? billsRes.data : billsRes.data.bills || [];
      const ordersData = Array.isArray(ordersRes.data) ? ordersRes.data : ordersRes.data.orders || [];
      setBills(billsData);
      setOrders(ordersData);
    } catch (error) {
      console.error('Error fetching billing data:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalBills = bills.length;
  const totalRevenue = bills.reduce((sum, b) => sum + (b.total || 0), 0);
  const averageBill = totalBills > 0 ? totalRevenue / totalBills : 0;

  const handleViewBill = (bill) => {
    setSelectedBill(bill);
    setShowInvoice(true);
  };

  const handlePrintBill = () => {
    window.print();
  };

  const handleGenerateBillForOrder = (order) => {
    setSelectedOrder(order);
    setShowGenerateBillModal(true);
  };

  const handleCreateBill = async () => {
    if (!selectedOrder) return;

    try {
      const billData = {
        orderId: selectedOrder._id,
        paymentMethod: 'cash',
        paymentStatus: 'pending'
      };

      const response = await billAPI.createBill(billData);
      setBills([response.data, ...bills]);
      setShowGenerateBillModal(false);
      setSelectedBill(response.data);
      setShowInvoice(true);
      // Clear URL parameter
      window.history.replaceState({}, '', '/billing');
    } catch (error) {
      console.error('Error creating bill:', error);
      alert('Failed to create bill: ' + (error.response?.data?.error || error.message));
    }
  };

  if (loading) {
    return <div className="billing-container"><p>Loading...</p></div>;
  }

  return (
    <div className="billing-container">
      <div className="billing-header">
        <h1>Billing Management</h1>
        <p>Generate and manage customer bills</p>
      </div>

      {/* Stats Grid */}
      <div className="billing-stats-grid">
        <div className="billing-stat-card primary">
          <div className="stat-header">
            <div className="stat-icon">📄</div>
            <div className="stat-content">
              <h3>{totalBills}</h3>
              <p>Total Bills</p>
            </div>
          </div>
        </div>

        <div className="billing-stat-card success">
          <div className="stat-header">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <h3>₹{totalRevenue.toLocaleString()}</h3>
              <p>Total Revenue</p>
            </div>
          </div>
        </div>

        <div className="billing-stat-card info">
          <div className="stat-header">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <h3>₹{averageBill.toLocaleString()}</h3>
              <p>Average Bill</p>
            </div>
          </div>
        </div>

        <div className="billing-stat-card warning">
          <div className="stat-header">
            <div className="stat-icon">⏰</div>
            <div className="stat-content">
              <h3>{orders.filter(o => o.status === 'completed' && o.paymentStatus === 'pending').length}</h3>
              <p>Pending Payments</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bills Table */}
      <div className="bills-section">
        <div className="bills-header">
          <h2>Generated Bills</h2>
        </div>

        <div className="bills-list">
          {bills.map((bill) => (
            <div key={bill._id} className="bill-item">
              <div className="bill-info">
                <h4>Bill #{bill.billNumber}</h4>
                <p>Order #{bill.order?.orderNumber || 'N/A'} • {new Date(bill.createdAt).toLocaleDateString()}</p>
                <p className="bill-meta">{bill.items?.length || 0} items</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div className="bill-amount">₹{bill.total}</div>
                <button
                  onClick={() => handleViewBill(bill)}
                  className="generate-bill-btn"
                >
                  View Bill
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Completed Orders Ready for Billing */}
      <div className="bills-section">
        <div className="bills-header">
          <h2>Completed Orders</h2>
          <p>Orders ready for billing</p>
        </div>

        <div className="bills-list">
          {orders.filter(o => {
            // Show completed orders that don't have bills yet
            const hasBill = bills.some(bill => bill.order?._id === o._id || bill.order === o._id);
            return o.status === 'completed' && !hasBill;
          }).map((order) => (
            <div key={order._id} className="bill-item">
              <div className="bill-info">
                <h4>Order #{order.orderNumber}</h4>
                <p>Table {order.tableNumber || 'N/A'} • {new Date(order.createdAt).toLocaleDateString()}</p>
                <p className="bill-meta">{order.items?.length || 0} items</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div className="bill-amount">₹{order.total}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span className="status-badge completed">
                      {order.status}
                    </span>
                    <span className={`status-badge ${order.paymentStatus}`}>
                      {order.paymentStatus}
                    </span>
                  </div>
                  <button
                    onClick={() => handleGenerateBillForOrder(order)}
                    className="generate-bill-btn"
                    style={{
                      padding: '0.5rem 1rem',
                      fontSize: '0.9rem',
                      fontWeight: '600',
                      color: 'white',
                      background: 'linear-gradient(135deg, #667eea, #764ba2)',
                      border: 'none',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Generate Bill
                  </button>
                </div>
              </div>
            </div>
          ))}
          {orders.filter(o => {
            const hasBill = bills.some(bill => bill.order?._id === o._id || bill.order === o._id);
            return o.status === 'completed' && !hasBill;
          }).length === 0 && (
            <div style={{
              padding: '3rem',
              textAlign: 'center',
              color: '#999',
              fontSize: '1rem'
            }}>
              <p>No completed orders waiting for billing.</p>
              <p style={{ fontSize: '0.9rem', marginTop: '0.5rem' }}>
                Go to Orders page to change order status to "Completed"
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Invoice Modal */}
      {showInvoice && selectedBill && (
        <div className="invoice-modal-overlay" onClick={() => setShowInvoice(false)}>
          <div className="invoice-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="invoice-modal-header">
              <h2>Invoice - {selectedBill.billNumber}</h2>
              <div className="invoice-modal-actions">
                <button onClick={handlePrintBill} className="print-invoice-btn">
                  🖨️ Print
                </button>
                <button className="modal-close" onClick={() => setShowInvoice(false)}>×</button>
              </div>
            </div>

            <div className="invoice-content">
              <div className="invoice-header">
                <div className="invoice-logo">
                  <div className="logo-text">🍽️</div>
                  <div>
                    <h1>Restaurant Billing</h1>
                    <p>Your Premium Dining Experience</p>
                  </div>
                </div>
                <div className="invoice-title">
                  <h1>INVOICE</h1>
                  <p>#{selectedBill.billNumber}</p>
                </div>
              </div>

              <div className="invoice-details">
                <div className="invoice-from">
                  <h3>From</h3>
                  <p><strong>Restaurant Billing</strong></p>
                  <p>123 Food Street</p>
                  <p>Culinary City, CC 12345</p>
                  <p>Phone: +1 234 567 8900</p>
                  <p>Email: info@restaurant.com</p>
                </div>
                <div className="invoice-to">
                  <h3>Bill To</h3>
                  <p><strong>Customer</strong></p>
                  <p>Table: {selectedBill.order?.tableNumber || 'N/A'}</p>
                  <p>Date: {new Date(selectedBill.createdAt).toLocaleDateString()}</p>
                  <p>Time: {new Date(selectedBill.createdAt).toLocaleTimeString()}</p>
                </div>
              </div>

              <div className="invoice-table-container">
                <table className="invoice-table">
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedBill.items?.map((item, index) => (
                      <tr key={index}>
                        <td>{typeof item.name === 'string' ? item.name : item.name?.name || 'Item'}</td>
                        <td>{item.quantity}</td>
                        <td>₹{item.price}</td>
                        <td>₹{item.subtotal || (item.price * item.quantity)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="invoice-summary">
                <div className="summary-details">
                  <div className="summary-row">
                    <span>Subtotal:</span>
                    <span>₹{selectedBill.subtotal}</span>
                  </div>
                  <div className="summary-row">
                    <span>Tax (5%):</span>
                    <span>₹{selectedBill.tax}</span>
                  </div>
                  {selectedBill.discount > 0 && (
                    <div className="summary-row">
                      <span>Discount:</span>
                      <span>-₹{selectedBill.discount}</span>
                    </div>
                  )}
                  <div className="summary-row total">
                    <span>Total Amount:</span>
                    <span>₹{selectedBill.total}</span>
                  </div>
                </div>
                <div className="payment-info">
                  <h4>Payment Information</h4>
                  <p className="payment-status">✓ {selectedBill.paymentStatus}</p>
                  <p>Method: {selectedBill.paymentMethod}</p>
                </div>
              </div>

              <div className="invoice-footer">
                <div className="footer-section">
                  <h4>Terms & Conditions</h4>
                  <ul>
                    <li>All items are non-refundable</li>
                    <li>Please retain receipt for your records</li>
                    <li>Thank you for dining with us!</li>
                  </ul>
                </div>
                <div className="footer-signature">
                  <p>Authorized Signature</p>
                  <div className="signature-line"></div>
                </div>
              </div>

              <div className="invoice-note">
                <p>🎉 Thank you for your business! Visit us again soon!</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Generate Bill Modal */}
      {showGenerateBillModal && selectedOrder && (
        <div className="modal-overlay" onClick={() => setShowGenerateBillModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <div className="modal-header">
              <h2>Generate Bill</h2>
              <button className="modal-close" onClick={() => setShowGenerateBillModal(false)}>×</button>
            </div>
            <div className="modal-body" style={{ padding: '2rem' }}>
              <div style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ marginBottom: '1rem', color: '#333' }}>Order Summary</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Order Number:</span>
                  <strong>#{selectedOrder.orderNumber || selectedOrder._id.slice(-6)}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Table:</span>
                  <strong>{selectedOrder.tableNumber || 'N/A'}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Customer:</span>
                  <strong>{selectedOrder.customerInfo?.name || 'N/A'}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Items:</span>
                  <strong>{selectedOrder.items?.length || 0} items</strong>
                </div>
              </div>

              <div style={{ borderTop: '2px solid #eee', paddingTop: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Subtotal:</span>
                  <span>₹{selectedOrder.subtotal || 0}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span>Tax:</span>
                  <span>₹{selectedOrder.tax || 0}</span>
                </div>
                {selectedOrder.deliveryFee > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span>Delivery Fee:</span>
                    <span>₹{selectedOrder.deliveryFee}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 'bold', marginTop: '1rem', paddingTop: '1rem', borderTop: '2px solid #333' }}>
                  <span>Total Amount:</span>
                  <span>₹{selectedOrder.total || 0}</span>
                </div>
              </div>

              <div className="modal-actions" style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button
                  onClick={handleCreateBill}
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
                  onClick={() => setShowGenerateBillModal(false)}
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
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Billing;
