import { ORDER_STATUSES, PAYMENT_METHODS, TABLE_STATUS } from './constants';

export const formatCurrency = (amount) => {
  return `₹${parseFloat(amount).toFixed(2)}`;
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleString();
};

export const formatTime = (dateString) => {
  return new Date(dateString).toLocaleTimeString();
};

export const getStatusColor = (status, type = 'order') => {
  const colors = {
    order: {
      [ORDER_STATUSES.PENDING]: 'warning',
      [ORDER_STATUSES.PREPARING]: 'info',
      [ORDER_STATUSES.READY]: 'success',
      [ORDER_STATUSES.COMPLETED]: 'success',
      [ORDER_STATUSES.CANCELLED]: 'error'
    },
    table: {
      [TABLE_STATUS.AVAILABLE]: 'success',
      [TABLE_STATUS.OCCUPIED]: 'error',
      [TABLE_STATUS.RESERVED]: 'warning',
      [TABLE_STATUS.CLEANING]: 'info'
    },
    payment: {
      [PAYMENT_METHODS.CASH]: 'success',
      [PAYMENT_METHODS.CARD]: 'info',
      [PAYMENT_METHODS.UPI]: 'warning',
      [PAYMENT_METHODS.WALLET]: 'secondary'
    }
  };
  
  return colors[type]?.[status] || 'default';
};

export const getStatusText = (status, type = 'order') => {
  const statusTexts = {
    order: {
      [ORDER_STATUSES.PENDING]: 'Pending',
      [ORDER_STATUSES.PREPARING]: 'Preparing',
      [ORDER_STATUSES.READY]: 'Ready',
      [ORDER_STATUSES.COMPLETED]: 'Completed',
      [ORDER_STATUSES.CANCELLED]: 'Cancelled'
    },
    table: {
      [TABLE_STATUS.AVAILABLE]: 'Available',
      [TABLE_STATUS.OCCUPIED]: 'Occupied',
      [TABLE_STATUS.RESERVED]: 'Reserved',
      [TABLE_STATUS.CLEANING]: 'Cleaning'
    },
    payment: {
      [PAYMENT_METHODS.CASH]: 'Cash',
      [PAYMENT_METHODS.CARD]: 'Card',
      [PAYMENT_METHODS.UPI]: 'UPI',
      [PAYMENT_METHODS.WALLET]: 'Wallet'
    }
  };
  
  return statusTexts[type]?.[status] || status;
};

export const calculateOrderTotal = (items) => {
  return items.reduce((total, item) => total + (item.quantity * item.price), 0);
};

export const calculateGST = (subtotal, category = 'food') => {
  const rates = {
    food: 0.05,
    beverages: 0.12,
    service: 0.18
  };
  return subtotal * (rates[category] || rates.food);
};

export const generateBillNumber = (orderId) => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `BILL-${orderId}-${timestamp}-${random}`;
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validatePhone = (phone) => {
  const re = /^[6-9]\d{9}$/;
  return re.test(phone);
};

export const getEstimatedTime = (items) => {
  // Base time: 15 minutes + 5 minutes per item
  const baseTime = 15;
  const perItemTime = 5;
  return baseTime + (items.length * perItemTime);
};
