const mongoose = require('mongoose');
const { Table, Reservation } = require('./models/Table');
const Order = require('./models/Order');
const Bill = require('./models/Bill');
const { InventoryItem, InventoryTransaction } = require('./models/Inventory');
const { MenuItem } = require('./models/Menu');
const User = require('./models/User');
require('dotenv').config();

const seedAll = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant-billing');
    console.log('MongoDB Connected');

    // Clear existing data
    await Table.deleteMany({});
    await Order.deleteMany({});
    await Bill.deleteMany({});
    await InventoryItem.deleteMany({});
    await InventoryTransaction.deleteMany({});

    // Drop old qrCode index if it exists
    try {
      await Table.collection.dropIndex('qrCode_1');
    } catch (err) {
      // Index might not exist, ignore
    }

    console.log('Cleared existing data');

    // Create Tables
    const tables = [];
    for (let i = 1; i <= 12; i++) {
      tables.push({
        tableNumber: i,
        capacity: i <= 4 ? 2 : i <= 8 ? 4 : 6,
        status: i <= 4 ? 'occupied' : i <= 8 ? 'available' : i === 9 ? 'reserved' : 'available',
        location: i <= 6 ? 'Indoor' : 'Outdoor'
      });
    }
    const createdTables = await Table.insertMany(tables);
    console.log(`✅ ${createdTables.length} tables created`);

    // Get customer user
    const customer = await User.findOne({ role: 'customer' });
    const admin = await User.findOne({ role: 'admin' });

    // Get some menu items
    const menuItems = await MenuItem.find().limit(20);

    // Create sample orders
    const orders = [];
    const bills = [];

    // Order 1 - Completed
    const order1Items = [
      { menuItem: menuItems[0]._id, name: menuItems[0].name, quantity: 2, price: menuItems[0].price, subtotal: menuItems[0].price * 2 },
      { menuItem: menuItems[4]._id, name: menuItems[4].name, quantity: 1, price: menuItems[4].price, subtotal: menuItems[4].price },
      { menuItem: menuItems[10]._id, name: menuItems[10].name, quantity: 3, price: menuItems[10].price, subtotal: menuItems[10].price * 3 }
    ];
    const order1Total = order1Items.reduce((sum, item) => sum + item.subtotal, 0);
    const order1 = await Order.create({
      orderNumber: '1001',
      tableNumber: createdTables[0].tableNumber,
      customer: customer._id,
      items: order1Items,
      subtotal: order1Total,
      tax: order1Total * 0.05,
      total: order1Total * 1.05,
      status: 'completed',
      orderType: 'dine-in',
      paymentStatus: 'paid',
      issuedBy: admin._id
    });

    const bill1 = await Bill.create({
      billNumber: 'BILL-1001',
      order: order1._id,
      customer: customer._id,
      tableNumber: createdTables[0]._id,
      items: order1Items,
      subtotal: order1Total,
      tax: order1Total * 0.05,
      discount: 0,
      total: order1Total * 1.05,
      paymentMethod: 'cash',
      paymentStatus: 'paid',
      issuedBy: admin._id
    });

    // Order 2 - Pending
    const order2Items = [
      { menuItem: menuItems[1]._id, name: menuItems[1].name, quantity: 1, price: menuItems[1].price, subtotal: menuItems[1].price },
      { menuItem: menuItems[5]._id, name: menuItems[5].name, quantity: 2, price: menuItems[5].price, subtotal: menuItems[5].price * 2 },
      { menuItem: menuItems[11]._id, name: menuItems[11].name, quantity: 2, price: menuItems[11].price, subtotal: menuItems[11].price * 2 }
    ];
    const order2Total = order2Items.reduce((sum, item) => sum + item.subtotal, 0);
    const order2 = await Order.create({
      orderNumber: "1002",
      tableNumber: createdTables[1]._id,
      customer: customer._id,
      items: order2Items,
      subtotal: order2Total,
      tax: order2Total * 0.05,
      total: order2Total * 1.05,
      status: 'preparing',
      orderType: 'dine-in',
      paymentStatus: 'pending'
    });

    // Order 3 - Completed
    const order3Items = [
      { menuItem: menuItems[13]._id, name: menuItems[13].name, quantity: 1, price: menuItems[13].price, subtotal: menuItems[13].price },
      { menuItem: menuItems[15]._id, name: menuItems[15].name, quantity: 1, price: menuItems[15].price, subtotal: menuItems[15].price },
      { menuItem: menuItems[18]._id, name: menuItems[18].name, quantity: 2, price: menuItems[18].price, subtotal: menuItems[18].price * 2 }
    ];
    const order3Total = order3Items.reduce((sum, item) => sum + item.subtotal, 0);
    const order3 = await Order.create({
      orderNumber: "1003",
      tableNumber: createdTables[2]._id,
      customer: customer._id,
      items: order3Items,
      subtotal: order3Total,
      tax: order3Total * 0.05,
      total: order3Total * 1.05,
      status: 'completed',
      orderType: 'dine-in',
      paymentStatus: 'paid',
      issuedBy: admin._id
    });

    const bill3 = await Bill.create({
      billNumber: 'BILL-1003',
      order: order3._id,
      customer: customer._id,
      tableNumber: createdTables[2]._id,
      items: order3Items,
      subtotal: order3Total,
      tax: order3Total * 0.05,
      discount: 50,
      total: (order3Total * 1.05) - 50,
      paymentMethod: 'card',
      paymentStatus: 'paid',
      issuedBy: admin._id
    });

    // Order 4 - Pending (Current)
    const order4Items = [
      { menuItem: menuItems[2]._id, name: menuItems[2].name, quantity: 2, price: menuItems[2].price, subtotal: menuItems[2].price * 2 },
      { menuItem: menuItems[7]._id, name: menuItems[7].name, quantity: 1, price: menuItems[7].price, subtotal: menuItems[7].price },
      { menuItem: menuItems[12]._id, name: menuItems[12].name, quantity: 4, price: menuItems[12].price, subtotal: menuItems[12].price * 4 }
    ];
    const order4Total = order4Items.reduce((sum, item) => sum + item.subtotal, 0);
    const order4 = await Order.create({
      orderNumber: "1004",
      tableNumber: createdTables[3]._id,
      customer: customer._id,
      items: order4Items,
      subtotal: order4Total,
      tax: order4Total * 0.05,
      total: order4Total * 1.05,
      status: 'pending',
      orderType: 'dine-in',
      paymentStatus: 'pending'
    });

    console.log('✅ 4 sample orders created');
    console.log('✅ 3 sample bills created');

    // Create Inventory Items
    const inventoryItems = [
      {
        name: 'Tomatoes',
        category: 'Vegetables',
        unit: 'kg',
        currentStock: 25,
        minStock: 10,
        maxStock: 50,
        reorderPoint: 15,
        unitPrice: 40,
        supplier: 'Fresh Farms'
      },
      {
        name: 'Chicken Breast',
        category: 'Meat',
        unit: 'kg',
        currentStock: 15,
        minStock: 5,
        maxStock: 30,
        reorderPoint: 8,
        unitPrice: 250,
        supplier: 'Meat Masters'
      },
      {
        name: 'Basmati Rice',
        category: 'Grains',
        unit: 'kg',
        currentStock: 8,
        minStock: 10,
        maxStock: 100,
        reorderPoint: 15,
        unitPrice: 120,
        supplier: 'Rice Traders'
      },
      {
        name: 'Cooking Oil',
        category: 'Pantry',
        unit: 'l',
        currentStock: 4,
        minStock: 10,
        maxStock: 50,
        reorderPoint: 12,
        unitPrice: 180,
        supplier: 'Oil Depot'
      },
      {
        name: 'Wheat Flour',
        category: 'Grains',
        unit: 'kg',
        currentStock: 30,
        minStock: 15,
        maxStock: 80,
        reorderPoint: 20,
        unitPrice: 45,
        supplier: 'Grain Store'
      },
      {
        name: 'Paneer',
        category: 'Dairy',
        unit: 'kg',
        currentStock: 10,
        minStock: 5,
        maxStock: 20,
        reorderPoint: 7,
        unitPrice: 280,
        supplier: 'Dairy Fresh'
      },
      {
        name: 'Milk',
        category: 'Dairy',
        unit: 'l',
        currentStock: 3,
        minStock: 10,
        maxStock: 40,
        reorderPoint: 12,
        unitPrice: 60,
        supplier: 'Dairy Fresh'
      },
      {
        name: 'Onions',
        category: 'Vegetables',
        unit: 'kg',
        currentStock: 20,
        minStock: 10,
        maxStock: 50,
        reorderPoint: 15,
        unitPrice: 35,
        supplier: 'Fresh Farms'
      },
      {
        name: 'Potatoes',
        category: 'Vegetables',
        unit: 'kg',
        currentStock: 40,
        minStock: 15,
        maxStock: 60,
        reorderPoint: 20,
        unitPrice: 25,
        supplier: 'Fresh Farms'
      },
      {
        name: 'Garlic',
        category: 'Spices',
        unit: 'kg',
        currentStock: 5,
        minStock: 3,
        maxStock: 15,
        reorderPoint: 5,
        unitPrice: 180,
        supplier: 'Spice Mart'
      },
      {
        name: 'Ginger',
        category: 'Spices',
        unit: 'kg',
        currentStock: 4,
        minStock: 2,
        maxStock: 10,
        reorderPoint: 4,
        unitPrice: 120,
        supplier: 'Spice Mart'
      },
      {
        name: 'Green Chillies',
        category: 'Vegetables',
        unit: 'kg',
        currentStock: 3,
        minStock: 2,
        maxStock: 10,
        reorderPoint: 3,
        unitPrice: 80,
        supplier: 'Fresh Farms'
      },
      {
        name: 'Coriander',
        category: 'Herbs',
        unit: 'kg',
        currentStock: 2,
        minStock: 1,
        maxStock: 5,
        reorderPoint: 2,
        unitPrice: 40,
        supplier: 'Fresh Farms'
      },
      {
        name: 'Butter',
        category: 'Dairy',
        unit: 'kg',
        currentStock: 8,
        minStock: 5,
        maxStock: 20,
        reorderPoint: 7,
        unitPrice: 400,
        supplier: 'Dairy Fresh'
      },
      {
        name: 'Yogurt',
        category: 'Dairy',
        unit: 'l',
        currentStock: 6,
        minStock: 5,
        maxStock: 25,
        reorderPoint: 8,
        unitPrice: 80,
        supplier: 'Dairy Fresh'
      }
    ];

    await InventoryItem.insertMany(inventoryItems);
    console.log(`✅ ${inventoryItems.length} inventory items created`);

    console.log('\n🎉 All sample data seeded successfully!');
    console.log(`\n📊 Summary:`);
    console.log(`   Tables: ${createdTables.length}`);
    console.log(`   Orders: 4`);
    console.log(`   Bills: 3`);
    console.log(`   Inventory Items: ${inventoryItems.length}`);
    console.log('\n✨ Your restaurant system is ready to use!');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedAll();
