export const ORDER_STATUSES = {
  PENDING: 'pending',
  PREPARING: 'preparing',
  READY: 'ready',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled'
};

export const PAYMENT_METHODS = {
  CASH: 'cash',
  CARD: 'card',
  UPI: 'upi',
  WALLET: 'wallet'
};

export const TABLE_STATUS = {
  AVAILABLE: 'available',
  OCCUPIED: 'occupied',
  RESERVED: 'reserved',
  CLEANING: 'cleaning'
};

export const CATEGORIES = [
  'Starter',
  'Main Course',
  'Dal',
  'Bread', 
  'Rice',
  'Beverages',
  'Dessert',
  'Snacks'
];

export const GST_RATES = {
  FOOD: 0.05, // 5% GST for food items
  BEVERAGES: 0.12, // 12% GST for beverages
  SERVICE: 0.18 // 18% GST for service charge
};
