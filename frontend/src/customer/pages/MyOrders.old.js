import React, { useState } from 'react';

const MyOrders = () => {
  const [orders] = useState([
    {
      id: 'ORD001',
      date: '2024-01-15',
      total: 580,
      status: 'completed',
      items: [
        { name: 'Paneer Tikka', quantity: 2, price: 280 },
        { name: 'Garlic Naan', quantity: 2, price: 60 }
      ],
      deliveryTime: '30 min'
    },
    {
      id: 'ORD002',
      date: '2024-01-14',
      total: 1020,
      status: 'preparing',
      items: [
        { name: 'Butter Chicken', quantity: 1, price: 320 },
        { name: 'Dal Makhani', quantity: 1, price: 220 },
        { name: 'Tandoori Roti', quantity: 4, price: 40 },
        { name: 'Mango Lassi', quantity: 2, price: 120 }
      ],
      deliveryTime: '25 min'
    },
    {
      id: 'ORD003',
      date: '2024-01-13',
      total: 450,
      status: 'delivered',
      items: [
        { name: 'Vegetable Samosa', quantity: 3, price: 90 },
        { name: 'Gulab Jamun', quantity: 3, price: 80 }
      ],
      deliveryTime: '20 min'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
      case 'delivered':
        return '#4caf50';
      case 'preparing':
        return '#ff9800';
      case 'pending':
        return '#2196f3';
      case 'cancelled':
        return '#f44336';
      default:
        return '#666';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
      case 'delivered':
        return '✓';
      case 'preparing':
        return '⏳';
      case 'pending':
        return '⏰';
      case 'cancelled':
        return '✕';
      default:
        return '•';
    }
  };

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2rem',
      background: '#f9f9f9',
      minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', color: '#333', marginBottom: '0.5rem' }}>
          My Orders
        </h1>
        <p style={{ fontSize: '1.1rem', color: '#666', margin: 0 }}>
          Track your order history and status
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
        gap: '1.5rem'
      }}>
        {orders.map((order) => (
          <div key={order.id} style={{
            background: 'white',
            borderRadius: '12px',
            padding: '1.5rem',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            transition: 'all 0.3s ease'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '1.5rem',
              paddingBottom: '1rem',
              borderBottom: '2px solid #f0f0f0'
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <span style={{ fontSize: '0.875rem', color: '#666', fontWeight: '500' }}>Order ID:</span>
                  <span style={{ fontSize: '1rem', color: '#333', fontWeight: '700' }}>#{order.id}</span>
                </div>
                <div style={{ fontSize: '0.875rem', color: '#999' }}>{order.date}</div>
              </div>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.375rem',
                fontWeight: '600',
                fontSize: '0.875rem',
                padding: '0.375rem 0.75rem',
                borderRadius: '20px',
                background: 'rgba(0, 0, 0, 0.05)',
                color: getStatusColor(order.status)
              }}>
                <span style={{ fontSize: '1rem' }}>{getStatusIcon(order.status)}</span>
                <span style={{ textTransform: 'capitalize' }}>{order.status.toUpperCase()}</span>
              </div>
            </div>

            <div style={{ marginBottom: '1.5rem' }}>
              {order.items.map((item, index) => (
                <div key={index} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem 0',
                  borderBottom: index < order.items.length - 1 ? '1px solid #f5f5f5' : 'none'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1 }}>
                    <span style={{ fontSize: '0.95rem', color: '#333', fontWeight: '500' }}>{item.name}</span>
                    <span style={{ fontSize: '0.875rem', color: '#999', fontWeight: '400' }}>× {item.quantity}</span>
                  </div>
                  <span style={{ fontSize: '0.95rem', color: '#333', fontWeight: '600' }}>₹{item.price}</span>
                </div>
              ))}
            </div>

            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem 0',
              marginBottom: '1rem',
              borderTop: '2px solid #f0f0f0'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1rem', color: '#666', fontWeight: '500' }}>Total:</span>
                <span style={{ fontSize: '1.25rem', color: '#333', fontWeight: '700' }}>₹{order.total}</span>
              </div>
              {order.deliveryTime && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.375rem',
                  fontSize: '0.875rem',
                  color: '#666',
                  background: '#f8f8f8',
                  padding: '0.375rem 0.75rem',
                  borderRadius: '20px'
                }}>
                  <span style={{ fontSize: '1rem' }}>⏱️</span>
                  <span>{order.deliveryTime}</span>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button style={{
                flex: 1,
                padding: '0.75rem 1rem',
                fontSize: '0.95rem',
                fontWeight: '600',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                border: 'none',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white'
              }}>
                Track Order
              </button>
              <button style={{
                flex: 1,
                padding: '0.75rem 1rem',
                fontSize: '0.95rem',
                fontWeight: '600',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                background: 'white',
                color: '#667eea',
                border: '2px solid #667eea'
              }}>
                Reorder
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;