const express = require('express');
const router = express.Router();
const { Category, MenuItem } = require('../models/Menu');
const Order = require('../models/Order');
const { Table } = require('../models/Table');
const { InventoryItem } = require('../models/Inventory');

router.get('/overview', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const [todayOrders, menuItems, tables, inventoryStats, categories] = await Promise.all([
      Order.find({
        createdAt: { $gte: today, $lt: tomorrow }
      }),
      MenuItem.countDocuments({ isAvailable: true }),
      Table.countDocuments(),
      InventoryItem.aggregate([
        { $match: { isActive: true } },
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            lowStock: { 
              $sum: { 
                $cond: [{ $lt: ['$currentStock', '$minStock'] }, 1, 0] 
              } 
            }
          }
        }
      ]),
      Category.countDocuments({ isActive: true })
    ]);
    
    const totalRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0);
    const pendingOrders = todayOrders.filter(order => order.status === 'pending').length;
    const completedOrders = todayOrders.filter(order => order.status === 'completed').length;
    const activeTables = await Table.countDocuments({ status: 'occupied' });
    
    res.json({
      revenue: {
        today: totalRevenue,
        avgOrderValue: todayOrders.length > 0 ? totalRevenue / todayOrders.length : 0
      },
      orders: {
        total: todayOrders.length,
        pending: pendingOrders,
        completed: completedOrders
      },
      tables: {
        total: tables,
        active: activeTables
      },
      menu: {
        items: menuItems,
        categories
      },
      inventory: inventoryStats[0] || { total: 0, lowStock: 0 }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/revenue', async (req, res) => {
  try {
    const { period = 'week' } = req.query;
    const now = new Date();
    let startDate = new Date();
    
    switch (period) {
      case 'day':
        startDate.setDate(now.getDate() - 1);
        break;
      case 'week':
        startDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        startDate.setMonth(now.getMonth() - 1);
        break;
      case 'year':
        startDate.setFullYear(now.getFullYear() - 1);
        break;
    }
    
    const orders = await Order.find({
      createdAt: { $gte: startDate, $lte: now },
      status: { $in: ['completed', 'served'] }
    });
    
    const dailyRevenue = {};
    orders.forEach(order => {
      const date = order.createdAt.toISOString().split('T')[0];
      dailyRevenue[date] = (dailyRevenue[date] || 0) + order.total;
    });
    
    const revenueData = Object.entries(dailyRevenue)
      .map(([date, revenue]) => ({ date, revenue }))
      .sort((a, b) => new Date(a.date) - new Date(b.date));
    
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    
    res.json({
      period,
      data: revenueData,
      summary: {
        totalRevenue,
        totalOrders,
        avgOrderValue
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/popular-items', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const orders = await Order.find({
      createdAt: { $gte: today, $lt: tomorrow },
      status: { $in: ['completed', 'served'] }
    }).populate('items.menuItem', 'name price');
    
    const itemStats = {};
    orders.forEach(order => {
      order.items.forEach(item => {
        if (item.menuItem) {
          const itemName = item.menuItem.name;
          if (!itemStats[itemName]) {
            itemStats[itemName] = {
              name: itemName,
              orders: 0,
              quantity: 0,
              revenue: 0
            };
          }
          itemStats[itemName].orders++;
          itemStats[itemName].quantity += item.quantity;
          itemStats[itemName].revenue += item.subtotal;
        }
      });
    });
    
    const popularItems = Object.values(itemStats)
      .sort((a, b) => b.orders - a.orders)
      .slice(0, 10);
    
    res.json(popularItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/recent-activity', async (req, res) => {
  try {
    const { type = 'all', limit = 10 } = req.query;
    
    let filter = {};
    if (type !== 'all') {
      filter.status = type;
    }
    
    const orders = await Order.find(filter)
      .populate('customer', 'username profile.firstName profile.lastName')
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));
    
    const activity = orders.map(order => ({
      id: order.orderNumber,
      type: 'order',
      customer: order.customer.profile?.firstName || order.customer.username,
      amount: order.total,
      status: order.status,
      time: order.createdAt,
      tableNumber: order.tableNumber,
      orderType: order.orderType
    }));
    
    res.json(activity);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/table-status', async (req, res) => {
  try {
    const tableStats = await Table.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
    
    const statusMap = tableStats.reduce((acc, stat) => {
      acc[stat._id] = stat.count;
      return acc;
    }, {});
    
    res.json({
      available: statusMap.available || 0,
      occupied: statusMap.occupied || 0,
      reserved: statusMap.reserved || 0,
      cleaning: statusMap.cleaning || 0
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;