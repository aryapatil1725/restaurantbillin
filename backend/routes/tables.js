const express = require('express');
const router = express.Router();
const { Table, Reservation } = require('../models/Table');

router.get('/tables', async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    
    const tables = await Table.find(filter)
      .populate('currentOrder', 'orderNumber total')
      .sort({ tableNumber: 1 });
    
    res.json(tables);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/tables/stats', async (req, res) => {
  try {
    const stats = await Table.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);
    
    const statusStats = stats.reduce((acc, stat) => {
      acc[stat._id] = stat.count;
      return acc;
    }, {});
    
    res.json(statusStats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/tables', async (req, res) => {
  try {
    const table = new Table(req.body);
    
    if (!table.qrCode) {
      table.qrCode = `TABLE-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
    
    await table.save();
    res.status(201).json(table);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/tables/:id', async (req, res) => {
  try {
    const table = await Table.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('currentOrder', 'orderNumber total');
    
    if (!table) {
      return res.status(404).json({ error: 'Table not found' });
    }
    
    res.json(table);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/tables/:id/status', async (req, res) => {
  try {
    const { status, orderId } = req.body;
    
    const updateData = { status };
    if (orderId) {
      updateData.currentOrder = status === 'occupied' ? orderId : null;
    }
    
    const table = await Table.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    ).populate('currentOrder', 'orderNumber total');
    
    if (!table) {
      return res.status(404).json({ error: 'Table not found' });
    }
    
    res.json(table);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/reservations', async (req, res) => {
  try {
    const { date, status } = req.query;
    const filter = {};
    
    if (date) {
      const startOfDay = new Date(date);
      const endOfDay = new Date(date);
      endOfDay.setDate(endOfDay.getDate() + 1);
      filter.date = { $gte: startOfDay, $lt: endOfDay };
    }
    
    if (status) filter.status = status;
    
    const reservations = await Reservation.find(filter)
      .populate('customer', 'username email profile')
      .populate('table', 'tableNumber capacity')
      .sort({ date: 1, time: 1 });
    
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/reservations', async (req, res) => {
  try {
    const reservation = new Reservation(req.body);
    await reservation.save();
    await reservation.populate('table', 'tableNumber capacity');
    res.status(201).json(reservation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/reservations/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    ).populate('table', 'tableNumber capacity');
    
    if (!reservation) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    
    res.json(reservation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;