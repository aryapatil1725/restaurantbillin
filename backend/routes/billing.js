const express = require('express');
const router = express.Router();
const Bill = require('../models/Bill');
const Order = require('../models/Order');

router.get('/', async (req, res) => {
  try {
    const { status, startDate, endDate, page = 1, limit = 20 } = req.query;
    const filter = {};
    
    if (status) filter.status = status;
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }
    
    const bills = await Bill.find(filter)
      .populate('order', 'orderNumber items total')
      .populate('customer', 'username email profile')
      .populate('issuedBy', 'username')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Bill.countDocuments(filter);
    
    res.json({
      bills,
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
    
    const bills = await Bill.find({
      createdAt: { $gte: today, $lt: tomorrow }
    })
    .populate('order', 'orderNumber total')
    .populate('customer', 'username email')
    .populate('issuedBy', 'username')
    .sort({ createdAt: -1 });
    
    res.json(bills);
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
    
    const [todayBills, weekBills, monthBills] = await Promise.all([
      Bill.find({ createdAt: { $gte: today, $lt: tomorrow } }),
      Bill.find({ 
        createdAt: { 
          $gte: new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000),
          $lt: tomorrow 
        } 
      }),
      Bill.find({ 
        createdAt: { 
          $gte: new Date(today.getFullYear(), today.getMonth(), 1),
          $lt: tomorrow 
        } 
      })
    ]);
    
    const todayRevenue = todayBills
      .filter(bill => bill.status === 'paid')
      .reduce((sum, bill) => sum + bill.total, 0);
    
    const weekRevenue = weekBills
      .filter(bill => bill.status === 'paid')
      .reduce((sum, bill) => sum + bill.total, 0);
    
    const monthRevenue = monthBills
      .filter(bill => bill.status === 'paid')
      .reduce((sum, bill) => sum + bill.total, 0);
    
    const paymentMethodStats = await Bill.aggregate([
      { $match: { createdAt: { $gte: today, $lt: tomorrow } } },
      { $group: { _id: '$paymentMethod', count: { $sum: 1 }, total: { $sum: '$total' } } }
    ]);
    
    res.json({
      today: {
        revenue: todayRevenue,
        bills: todayBills.length,
        paidBills: todayBills.filter(b => b.status === 'paid').length
      },
      week: {
        revenue: weekRevenue,
        bills: weekBills.length
      },
      month: {
        revenue: monthRevenue,
        bills: monthBills.length
      },
      paymentMethods: paymentMethodStats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const bill = await Bill.findById(req.params.id)
      .populate('order', 'orderNumber items total status')
      .populate('customer', 'username email profile')
      .populate('issuedBy', 'username');
    
    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }
    
    res.json(bill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { orderId, issuedBy } = req.body;
    
    const order = await Order.findById(orderId)
      .populate('items.menuItem', 'name price');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    const bill = new Bill({
      order: order._id,
      customer: order.customer,
      items: order.items.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        subtotal: item.subtotal
      })),
      subtotal: order.subtotal,
      tax: order.tax,
      deliveryFee: order.deliveryFee,
      tip: order.tip,
      total: order.total,
      paymentMethod: order.paymentMethod,
      issuedBy
    });
    
    await bill.save();
    await bill.populate('order', 'orderNumber');
    await bill.populate('customer', 'username email profile');
    await bill.populate('issuedBy', 'username');
    
    res.status(201).json(bill);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id/status', async (req, res) => {
  try {
    const { status, paymentMethod, splitPayments } = req.body;
    
    const updateData = { status };
    
    if (status === 'paid') {
      updateData.paidAt = new Date();
      updateData.paymentStatus = 'paid';
      updateData.paidAmount = req.body.paidAmount;
      
      if (paymentMethod) updateData.paymentMethod = paymentMethod;
      if (splitPayments) updateData.splitPayments = splitPayments;
    }
    
    const bill = await Bill.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    )
    .populate('order', 'orderNumber status')
    .populate('customer', 'username email')
    .populate('issuedBy', 'username');
    
    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }
    
    res.json(bill);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id/discount', async (req, res) => {
  try {
    const { discount, discountReason } = req.body;
    
    const bill = await Bill.findById(req.params.id);
    if (!bill) {
      return res.status(404).json({ error: 'Bill not found' });
    }
    
    const newTotal = bill.subtotal + bill.tax + bill.deliveryFee + bill.tip - discount;
    
    const updatedBill = await Bill.findByIdAndUpdate(
      req.params.id,
      {
        discount,
        discountReason,
        total: newTotal
      },
      { new: true, runValidators: true }
    )
    .populate('order', 'orderNumber')
    .populate('customer', 'username email');
    
    res.json(updatedBill);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;