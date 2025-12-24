const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./config/database');
require('dotenv').config();

const User = require('./models/User');
const { Category, MenuItem } = require('./models/Menu');
const Order = require('./models/Order');
const { InventoryItem, InventoryTransaction } = require('./models/Inventory');
const { Table, Reservation } = require('./models/Table');
const Bill = require('./models/Bill');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

connectDB();

const authMiddleware = require('./middleware/auth');

app.get('/api/test', (req, res) => {
  res.json({ message: 'Server is running!' });
});

app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

const dashboardRoutes = require('./routes/dashboard');
const menuRoutes = require('./routes/menu');
const orderRoutes = require('./routes/orders');
const inventoryRoutes = require('./routes/inventory');
const tableRoutes = require('./routes/tables');
const billRoutes = require('./routes/billing');
const authRoutes = require('./routes/auth');

app.use('/api/dashboard', dashboardRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/tables', tableRoutes);
app.use('/api/bills', billRoutes);
app.use('/api/auth', authRoutes);

app.get('/api/stats', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [orders, menuItems, tables, inventoryItems] = await Promise.all([
      Order.find({
        createdAt: { $gte: today, $lt: tomorrow }
      }),
      MenuItem.countDocuments(),
      Table.countDocuments({ status: 'occupied' }),
      InventoryItem.countDocuments({ currentStock: { $lt: 'minStock' } })
    ]);

    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const pendingOrders = orders.filter(order => order.status === 'pending').length;

    res.json({
      todayRevenue: totalRevenue,
      totalOrders: orders.length,
      pendingOrders,
      activeTables: tables,
      menuItems,
      lowStockItems: inventoryItems
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});