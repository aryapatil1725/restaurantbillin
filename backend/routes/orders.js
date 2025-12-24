const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { MenuItem } = require('../models/Menu');

router.get('/', async (req, res) => {
  try {
    const { status, startDate, endDate, customer, page = 1, limit = 20 } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (customer) filter.customer = customer; // Filter by customer ID
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const orders = await Order.find(filter)
      .populate('customer', 'username email')
      .populate('items.menuItem', 'name price')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Order.countDocuments(filter);

    // If it's a single array response (for backward compatibility)
    if (!page || page == 1 && !customer) {
      return res.json(orders);
    }

    res.json({
      orders,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/today', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const orders = await Order.find({
      createdAt: { $gte: today, $lt: tomorrow }
    })
    .populate('customer', 'username email')
    .populate('items.menuItem', 'name price')
    .sort({ createdAt: -1 });
    
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const [todayOrders, weekOrders, monthOrders] = await Promise.all([
      Order.find({ createdAt: { $gte: today, $lt: tomorrow } }),
      Order.find({ 
        createdAt: { 
          $gte: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000),
          $lt: tomorrow 
        } 
      }),
      Order.find({ 
        createdAt: { 
          $gte: new Date(today.getFullYear(), today.getMonth(), 1),
          $lt: tomorrow 
        } 
      })
    ]);
    
    const statusCounts = await Order.aggregate([
      { $match: { createdAt: { $gte: today, $lt: tomorrow } } },
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    const todayRevenue = todayOrders.reduce((sum, order) => sum + order.total, 0);
    const weekRevenue = weekOrders.reduce((sum, order) => sum + order.total, 0);
    const monthRevenue = monthOrders.reduce((sum, order) => sum + order.total, 0);
    
    res.json({
      today: {
        revenue: todayRevenue,
        orders: todayOrders.length,
        avgOrderValue: todayOrders.length > 0 ? todayRevenue / todayOrders.length : 0
      },
      week: {
        revenue: weekRevenue,
        orders: weekOrders.length
      },
      month: {
        revenue: monthRevenue,
        orders: monthOrders.length
      },
      statusCounts: statusCounts.reduce((acc, item) => {
        acc[item._id] = item.count;
        return acc;
      }, {})
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer', 'username email profile')
      .populate('items.menuItem', 'name price description');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { items, customerInfo, ...orderData } = req.body;
    
    let totalPrice = 0;
    const orderItems = [];
    
    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItemId);
      if (!menuItem || !menuItem.isAvailable) {
        return res.status(400).json({ error: `Menu item ${item.menuItemId} not available` });
      }
      
      const itemTotal = menuItem.price * item.quantity;
      totalPrice += itemTotal;
      
      orderItems.push({
        menuItem: menuItem._id,
        name: menuItem.name,
        price: menuItem.price,
        quantity: item.quantity,
        customizations: item.customizations || [],
        subtotal: itemTotal
      });
    }
    
    const tax = totalPrice * 0.05;
    const deliveryFee = orderData.orderType === 'delivery' ? 50 : 0;
    const finalTotal = totalPrice + tax + deliveryFee;
    
    const order = new Order({
      ...orderData,
      customerInfo,
      items: orderItems,
      subtotal: totalPrice,
      tax,
      deliveryFee,
      total: finalTotal,
      estimatedTime: 30
    });
    
    await order.save();
    await order.populate('items.menuItem', 'name price');
    
    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { 
        status,
        ...(status === 'completed' && { completedAt: new Date() })
      },
      { new: true, runValidators: true }
    ).populate('items.menuItem', 'name price');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json({ message: 'Order cancelled successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;