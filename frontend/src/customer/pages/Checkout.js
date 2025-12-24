import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { orderAPI } from '../../config/api';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useContext(CartContext);
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    orderType: 'dine-in',
    tableNumber: '',
    paymentMethod: 'cash',
    specialInstructions: '',
  });

  const [errors, setErrors] = useState({});
  const tables = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Name is required';
    }
    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(formData.customerPhone)) {
      newErrors.customerPhone = 'Please enter a valid 10-digit phone number';
    }
    if (formData.orderType === 'dine-in' && !formData.tableNumber) {
      newErrors.tableNumber = 'Please select a table';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      try {
        // Prepare order data
        const orderItems = cart.map(item => ({
          menuItemId: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          subtotal: item.price * item.quantity
        }));

        const orderData = {
          customer: user.id,
          customerInfo: {
            name: formData.customerName,
            phone: formData.customerPhone
          },
          items: orderItems,
          orderType: formData.orderType,
          tableNumber: formData.tableNumber || null,
          subtotal: subtotal,
          tax: taxAmount,
          total: total,
          status: 'pending',
          paymentStatus: 'pending',
          specialInstructions: formData.specialInstructions
        };

        // Create order
        await orderAPI.createOrder(orderData);

        // Clear cart
        clearCart();

        // Redirect to confirmation
        navigate('/customer/order-confirmation');
      } catch (error) {
        console.error('Error placing order:', error);
        alert('Failed to place order. Please try again.');
      }
    }
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const taxAmount = subtotal * 0.18;
  const total = subtotal + taxAmount;

  return (
    <div style={{
      maxWidth: '1400px',
      margin: '0 auto',
      padding: '2rem',
      background: '#f9f9f9',
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#333', marginBottom: '0.5rem' }}>
          Checkout
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#666', margin: 0 }}>
          Complete your order
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '2rem', alignItems: 'start' }}>
        <form onSubmit={handleSubmit} style={{
          background: 'white',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)'
        }}>
          <div style={{ marginBottom: '2.5rem' }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              color: '#333',
              marginBottom: '1.5rem',
              paddingBottom: '0.75rem',
              borderBottom: '2px solid #f0f0f0'
            }}>Contact Information</h2>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem' }}>
                Full Name *
              </label>
              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Enter your name"
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  fontSize: '1rem',
                  border: `2px solid ${errors.customerName ? '#f44336' : '#e0e0e0'}`,
                  borderRadius: '8px',
                  transition: 'all 0.3s ease'
                }}
              />
              {errors.customerName && (
                <span style={{ display: 'block', color: '#f44336', fontSize: '0.875rem', marginTop: '0.375rem' }}>
                  {errors.customerName}
                </span>
              )}
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem' }}>
                Phone Number *
              </label>
              <input
                type="tel"
                name="customerPhone"
                value={formData.customerPhone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  fontSize: '1rem',
                  border: `2px solid ${errors.customerPhone ? '#f44336' : '#e0e0e0'}`,
                  borderRadius: '8px',
                  transition: 'all 0.3s ease'
                }}
              />
              {errors.customerPhone && (
                <span style={{ display: 'block', color: '#f44336', fontSize: '0.875rem', marginTop: '0.375rem' }}>
                  {errors.customerPhone}
                </span>
              )}
            </div>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              color: '#333',
              marginBottom: '1.5rem',
              paddingBottom: '0.75rem',
              borderBottom: '2px solid #f0f0f0'
            }}>Order Details</h2>

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem' }}>
                Order Type *
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                {['dine-in', 'takeaway', 'delivery'].map((type) => (
                  <label key={type} style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '1rem',
                    border: `2px solid ${formData.orderType === type ? '#667eea' : '#e0e0e0'}`,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    background: formData.orderType === type ? '#f8f9ff' : 'white',
                    transition: 'all 0.3s ease'
                  }}>
                    <input
                      type="radio"
                      name="orderType"
                      value={type}
                      checked={formData.orderType === type}
                      onChange={handleChange}
                      style={{ marginRight: '0.75rem', width: '18px', height: '18px', cursor: 'pointer', accentColor: '#667eea' }}
                    />
                    <span style={{ fontSize: '1rem', color: formData.orderType === type ? '#667eea' : '#333', fontWeight: formData.orderType === type ? '600' : '400' }}>
                      {type === 'dine-in' ? '🍽️ Dine-in' : type === 'takeaway' ? '🥡 Takeaway' : '🚚 Delivery'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {formData.orderType === 'dine-in' && (
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem' }}>
                  Table Number *
                </label>
                <select
                  name="tableNumber"
                  value={formData.tableNumber}
                  onChange={handleChange}
                  style={{
                    width: '100%',
                    padding: '0.875rem 1rem',
                    fontSize: '1rem',
                    border: `2px solid ${errors.tableNumber ? '#f44336' : '#e0e0e0'}`,
                    borderRadius: '8px',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <option value="">Select a table</option>
                  {tables.map(table => (
                    <option key={table} value={table}>Table {table}</option>
                  ))}
                </select>
                {errors.tableNumber && (
                  <span style={{ display: 'block', color: '#f44336', fontSize: '0.875rem', marginTop: '0.375rem' }}>
                    {errors.tableNumber}
                  </span>
                )}
              </div>
            )}

            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem' }}>
                Payment Method *
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                {[
                  { value: 'cash', label: '💵 Cash' },
                  { value: 'card', label: '💳 Card' },
                  { value: 'upi', label: '📱 UPI' }
                ].map((method) => (
                  <label key={method.value} style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '1rem',
                    border: `2px solid ${formData.paymentMethod === method.value ? '#667eea' : '#e0e0e0'}`,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    background: formData.paymentMethod === method.value ? '#f8f9ff' : 'white',
                    transition: 'all 0.3s ease'
                  }}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method.value}
                      checked={formData.paymentMethod === method.value}
                      onChange={handleChange}
                      style={{ marginRight: '0.75rem', width: '18px', height: '18px', cursor: 'pointer', accentColor: '#667eea' }}
                    />
                    <span style={{ fontSize: '1rem', color: formData.paymentMethod === method.value ? '#667eea' : '#333', fontWeight: formData.paymentMethod === method.value ? '600' : '400' }}>
                      {method.label}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '600', color: '#333', marginBottom: '0.5rem' }}>
                Special Instructions (Optional)
              </label>
              <textarea
                name="specialInstructions"
                value={formData.specialInstructions}
                onChange={handleChange}
                placeholder="Any special requests or dietary requirements..."
                rows="4"
                style={{
                  width: '100%',
                  padding: '0.875rem 1rem',
                  fontSize: '1rem',
                  border: '2px solid #e0e0e0',
                  borderRadius: '8px',
                  resize: 'vertical',
                  minHeight: '100px'
                }}
              />
            </div>
          </div>

          <button type="submit" style={{
            width: '100%',
            padding: '1rem 2rem',
            fontSize: '1.1rem',
            fontWeight: '600',
            color: 'white',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)'
          }}>
            Place Order - ₹{total.toFixed(2)}
          </button>
        </form>

        <div style={{
          background: 'white',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          position: 'sticky',
          top: '2rem'
        }}>
          <h2 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#333',
            marginBottom: '1.5rem',
            paddingBottom: '0.75rem',
            borderBottom: '2px solid #f0f0f0'
          }}>Order Summary</h2>

          <div style={{ marginBottom: '1.5rem' }}>
            {cart.map(item => (
              <div key={item._id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                padding: '0.875rem 0',
                borderBottom: '1px solid #f5f5f5'
              }}>
                <span style={{ fontSize: '0.95rem', color: '#333', fontWeight: '500', flex: 1 }}>
                  {item.name} × {item.quantity}
                </span>
                <span style={{ fontSize: '0.95rem', color: '#333', fontWeight: '600', marginLeft: '1rem' }}>
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div style={{ height: '2px', background: '#f0f0f0', margin: '1.5rem 0' }}></div>

          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', fontSize: '1rem', color: '#666' }}>
            <span>Subtotal</span>
            <span>₹{subtotal.toFixed(2)}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', fontSize: '1rem', color: '#666' }}>
            <span>GST (18%)</span>
            <span>₹{taxAmount.toFixed(2)}</span>
          </div>

          <div style={{ height: '2px', background: '#f0f0f0', margin: '1.5rem 0' }}></div>

          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', fontSize: '1.25rem', fontWeight: '700', color: '#333' }}>
            <span>Total</span>
            <span>₹{total.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;