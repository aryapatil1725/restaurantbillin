const express = require('express');
const router = express.Router();
const { InventoryItem, InventoryTransaction } = require('../models/Inventory');

router.get('/', async (req, res) => {
  try {
    const { category, lowStock } = req.query;
    const filter = { isActive: true };
    
    if (category) filter.category = category;
    if (lowStock === 'true') {
      filter.$expr = { $lt: ['$currentStock', '$minStock'] };
    }
    
    const inventory = await InventoryItem.find(filter).sort({ name: 1 });
    
    const inventoryWithAlerts = inventory.map(item => ({
      ...item.toObject(),
      isLowStock: item.currentStock < item.minStock,
      stockPercentage: (item.currentStock / item.maxStock) * 100
    }));
    
    res.json(inventoryWithAlerts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/categories', async (req, res) => {
  try {
    const categories = await InventoryItem.distinct('category', { isActive: true });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const [totalItems, lowStockItems, outOfStockItems] = await Promise.all([
      InventoryItem.countDocuments({ isActive: true }),
      InventoryItem.countDocuments({ 
        isActive: true, 
        currentStock: { $lt: { $cond: ['$minStock', '$minStock', 0] } }
      }),
      InventoryItem.countDocuments({ 
        isActive: true, 
        currentStock: 0 
      })
    ]);
    
    const categoryStats = await InventoryItem.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);
    
    res.json({
      totalItems,
      lowStockItems,
      outOfStockItems,
      categories: categoryStats.reduce((acc, stat) => {
        acc[stat._id] = stat.count;
        return acc;
      }, {})
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/transactions', async (req, res) => {
  try {
    const { type, startDate, endDate, page = 1, limit = 20 } = req.query;
    const filter = {};
    
    if (type) filter.type = type;
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }
    
    const transactions = await InventoryTransaction.find(filter)
      .populate('inventoryItem', 'name unit category')
      .populate('performedBy', 'username')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await InventoryTransaction.countDocuments(filter);
    
    res.json({
      transactions,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const item = new InventoryItem(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/transactions', async (req, res) => {
  try {
    const { inventoryItem, type, quantity, reason, performedBy } = req.body;
    
    const item = await InventoryItem.findById(inventoryItem);
    if (!item) {
      return res.status(404).json({ error: 'Inventory item not found' });
    }
    
    let newQuantity = item.currentStock;
    if (type === 'purchase' || type === 'adjustment') {
      newQuantity += quantity;
    } else if (type === 'usage' || type === 'waste') {
      newQuantity -= quantity;
      if (newQuantity < 0) {
        return res.status(400).json({ error: 'Insufficient stock' });
      }
    }
    
    const transaction = new InventoryTransaction({
      inventoryItem,
      type,
      quantity,
      unitCost: item.unitPrice,
      totalCost: item.unitPrice * quantity,
      reason,
      performedBy
    });
    
    await item.updateOne({ currentStock: newQuantity });
    await transaction.save();
    
    await transaction.populate('inventoryItem', 'name unit category');
    await transaction.populate('performedBy', 'username');
    
    res.status(201).json(transaction);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const item = await InventoryItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!item) {
      return res.status(404).json({ error: 'Inventory item not found' });
    }
    
    res.json(item);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/:id/restock', async (req, res) => {
  try {
    const { quantity, reason, performedBy } = req.body;
    const item = await InventoryItem.findById(req.params.id);
    
    if (!item) {
      return res.status(404).json({ error: 'Inventory item not found' });
    }
    
    const transaction = new InventoryTransaction({
      inventoryItem: item._id,
      type: 'purchase',
      quantity,
      unitCost: item.unitPrice,
      totalCost: item.unitPrice * quantity,
      reason: reason || 'Restock',
      performedBy
    });
    
    await item.updateOne({ 
      currentStock: item.currentStock + quantity,
      lastRestocked: new Date()
    });
    
    await transaction.save();
    
    res.json({ message: 'Inventory restocked successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;