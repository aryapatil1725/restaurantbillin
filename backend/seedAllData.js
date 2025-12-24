const mongoose = require('mongoose');
const { Category, MenuItem } = require('./models/Menu');
const Order = require('./models/Order');
const { InventoryItem, InventoryTransaction } = require('./models/Inventory');
const { Table, Reservation } = require('./models/Table');
const Bill = require('./models/Bill');
const User = require('./models/User');
require('dotenv').config();

const seedAllData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant-billing');
    console.log('✅ MongoDB Connected');

    // Clear existing data (optional - remove this in production)
    await Category.deleteMany({});
    await MenuItem.deleteMany({});
    await Order.deleteMany({});
    await InventoryItem.deleteMany({});
    await InventoryTransaction.deleteMany({});
    await Table.deleteMany({});
    await Reservation.deleteMany({});
    await Bill.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create Menu Categories
    const categories = await Category.insertMany([
      { name: 'Appetizers', description: 'Starters and appetizers', order: 1, isActive: true },
      { name: 'Main Course', description: 'Main dishes', order: 2, isActive: true },
      { name: 'Desserts', description: 'Sweet endings', order: 3, isActive: true },
      { name: 'Beverages', description: 'Drinks and beverages', order: 4, isActive: true },
      { name: 'Soups', description: 'Hot and cold soups', order: 5, isActive: true }
    ]);
    console.log('✅ Menu categories created');

    // Create Menu Items
    const menuItems = await MenuItem.insertMany([
      // Appetizers
      {
        name: 'Spring Rolls',
        description: 'Crispy vegetable spring rolls with sweet chili sauce',
        price: 120,
        category: categories[0]._id,
        isAvailable: true,
        isPopular: true,
        order: 1,
        image: '/images/spring-rolls.jpg'
      },
      {
        name: 'Garlic Bread',
        description: 'Toasted bread with garlic butter and herbs',
        price: 80,
        category: categories[0]._id,
        isAvailable: true,
        order: 2,
        image: '/images/garlic-bread.jpg'
      },
      // Main Course
      {
        name: 'Butter Chicken',
        description: 'Tender chicken in creamy tomato sauce',
        price: 280,
        category: categories[1]._id,
        isAvailable: true,
        isPopular: true,
        order: 1,
        image: '/images/butter-chicken.jpg'
      },
      {
        name: 'Vegetable Biryani',
        description: 'Fragrant rice with mixed vegetables and spices',
        price: 220,
        category: categories[1]._id,
        isAvailable: true,
        order: 2,
        image: '/images/veg-biryani.jpg'
      },
      {
        name: 'Grilled Salmon',
        description: 'Fresh salmon grilled with herbs and lemon',
        price: 380,
        category: categories[1]._id,
        isAvailable: true,
        order: 3,
        image: '/images/grilled-salmon.jpg'
      },
      // Desserts
      {
        name: 'Chocolate Brownie',
        description: 'Warm chocolate brownie with vanilla ice cream',
        price: 150,
        category: categories[2]._id,
        isAvailable: true,
        isPopular: true,
        order: 1,
        image: '/images/chocolate-brownie.jpg'
      },
      {
        name: 'Gulab Jamun',
        description: 'Traditional Indian sweet dumplings in sugar syrup',
        price: 100,
        category: categories[2]._id,
        isAvailable: true,
        order: 2,
        image: '/images/gulab-jamun.jpg'
      },
      // Beverages
      {
        name: 'Fresh Lime Soda',
        description: 'Refreshing lime soda with mint',
        price: 60,
        category: categories[3]._id,
        isAvailable: true,
        order: 1,
        image: '/images/lime-soda.jpg'
      },
      {
        name: 'Mango Lassi',
        description: 'Traditional yogurt drink with mango',
        price: 80,
        category: categories[3]._id,
        isAvailable: true,
        isPopular: true,
        order: 2,
        image: '/images/mango-lassi.jpg'
      },
      // Soups
      {
        name: 'Tomato Soup',
        description: 'Creamy tomato soup with croutons',
        price: 90,
        category: categories[4]._id,
        isAvailable: true,
        order: 1,
        image: '/images/tomato-soup.jpg'
      },
      {
        name: 'Hot and Sour Soup',
        description: 'Spicy and tangy vegetable soup',
        price: 100,
        category: categories[4]._id,
        isAvailable: true,
        order: 2,
        image: '/images/hot-sour-soup.jpg'
      }
    ]);
    console.log('✅ Menu items created');

    // Create Tables
    const tables = await Table.insertMany([
      { tableNumber: 'T1', capacity: 4, status: 'available', location: 'Main Hall' },
      { tableNumber: 'T2', capacity: 4, status: 'available', location: 'Main Hall' },
      { tableNumber: 'T3', capacity: 2, status: 'available', location: 'Window Side' },
      { tableNumber: 'T4', capacity: 6, status: 'occupied', location: 'Private Room' },
      { tableNumber: 'T5', capacity: 4, status: 'available', location: 'Outdoor' },
      { tableNumber: 'T6', capacity: 8, status: 'available', location: 'Private Room' },
      { tableNumber: 'T7', capacity: 2, status: 'available', location: 'Window Side' },
      { tableNumber: 'T8', capacity: 4, status: 'available', location: 'Main Hall' }
    ]);
    console.log('✅ Tables created');

    // Create Inventory Items
    const inventoryItems = await InventoryItem.insertMany([
      { name: 'Chicken Breast', category: 'Meat', currentStock: 50, minStock: 10, maxStock: 100, unit: 'kg', unitPrice: 300 },
      { name: 'Rice', category: 'Grains', currentStock: 100, minStock: 20, maxStock: 200, unit: 'kg', unitPrice: 60 },
      { name: 'Tomatoes', category: 'Vegetables', currentStock: 30, minStock: 10, maxStock: 50, unit: 'kg', unitPrice: 40 },
      { name: 'Onions', category: 'Vegetables', currentStock: 40, minStock: 15, maxStock: 60, unit: 'kg', unitPrice: 30 },
      { name: 'Flour', category: 'Grains', currentStock: 80, minStock: 20, maxStock: 150, unit: 'kg', unitPrice: 25 },
      { name: 'Cooking Oil', category: 'Pantry', currentStock: 20, minStock: 5, maxStock: 40, unit: 'l', unitPrice: 150 },
      { name: 'Milk', category: 'Dairy', currentStock: 25, minStock: 10, maxStock: 50, unit: 'l', unitPrice: 50 },
      { name: 'Cheese', category: 'Dairy', currentStock: 15, minStock: 5, maxStock: 30, unit: 'kg', unitPrice: 400 }
    ]);
    console.log('✅ Inventory items created');

    // Get admin user for customer field
    const adminUser = await User.findOne({ email: 'admin@restaurant.com' });

    // Create Sample Orders
    const orders = await Order.insertMany([
      {
        orderNumber: 'ORD20241013001',
        customer: adminUser._id,
        customerInfo: {
          name: 'John Doe',
          phone: '+91 9876543210'
        },
        tableNumber: 'T4',
        items: [
          { 
            menuItem: menuItems[2]._id, 
            name: 'Butter Chicken', 
            price: 280, 
            quantity: 2, 
            subtotal: 560 
          },
          { 
            menuItem: menuItems[3]._id, 
            name: 'Vegetable Biryani', 
            price: 220, 
            quantity: 1, 
            subtotal: 220 
          },
          { 
            menuItem: menuItems[7]._id, 
            name: 'Fresh Lime Soda', 
            price: 60, 
            quantity: 2, 
            subtotal: 120 
          }
        ],
        status: 'completed',
        subtotal: 900,
        tax: 81,
        total: 981,
        paymentStatus: 'paid',
        orderType: 'dine-in'
      },
      {
        orderNumber: 'ORD20241013002',
        customer: adminUser._id,
        customerInfo: {
          name: 'Jane Smith',
          phone: '+91 9123456789'
        },
        tableNumber: 'T1',
        items: [
          { 
            menuItem: menuItems[0]._id, 
            name: 'Spring Rolls', 
            price: 120, 
            quantity: 1, 
            subtotal: 120 
          },
          { 
            menuItem: menuItems[5]._id, 
            name: 'Chocolate Brownie', 
            price: 150, 
            quantity: 1, 
            subtotal: 150 
          },
          { 
            menuItem: menuItems[8]._id, 
            name: 'Mango Lassi', 
            price: 80, 
            quantity: 1, 
            subtotal: 80 
          }
        ],
        status: 'preparing',
        subtotal: 350,
        tax: 31.5,
        total: 381.5,
        paymentStatus: 'pending',
        orderType: 'dine-in'
      },
      {
        orderNumber: 'ORD20241013003',
        customer: adminUser._id,
        customerInfo: {
          name: 'Bob Johnson',
          phone: '+91 9000012345'
        },
        tableNumber: null,
        items: [
          { 
            menuItem: menuItems[2]._id, 
            name: 'Butter Chicken', 
            price: 280, 
            quantity: 1, 
            subtotal: 280 
          },
          { 
            menuItem: menuItems[3]._id, 
            name: 'Vegetable Biryani', 
            price: 220, 
            quantity: 1, 
            subtotal: 220 
          },
          { 
            menuItem: menuItems[9]._id, 
            name: 'Hot and Sour Soup', 
            price: 100, 
            quantity: 1, 
            subtotal: 100 
          }
        ],
        status: 'pending',
        subtotal: 600,
        tax: 54,
        total: 654,
        paymentStatus: 'pending',
        orderType: 'takeaway'
      }
    ]);
    console.log('✅ Sample orders created');

    // Create Sample Bills
    const bills = await Bill.insertMany([
      {
        billNumber: 'BILL20241013001',
        order: orders[0]._id,
        customer: adminUser._id,
        items: orders[0].items,
        subtotal: 900,
        tax: 81,
        discount: 0,
        total: 981,
        paymentMethod: 'cash',
        paymentStatus: 'paid',
        status: 'paid'
      },
      {
        billNumber: 'BILL20241013002',
        order: orders[1]._id,
        customer: adminUser._id,
        items: orders[1].items,
        subtotal: 350,
        tax: 31.5,
        discount: 35,
        total: 346.5,
        paymentMethod: 'card',
        paymentStatus: 'pending',
        status: 'issued'
      }
    ]);
    console.log('✅ Sample bills created');

    // Create Inventory Transactions
    const transactions = await InventoryTransaction.insertMany([
      {
        inventoryItem: inventoryItems[0]._id,
        type: 'usage',
        quantity: 5,
        reason: 'Used in kitchen',
        performedBy: adminUser._id,
        date: new Date()
      },
      {
        inventoryItem: inventoryItems[1]._id,
        type: 'purchase',
        quantity: 20,
        reason: 'Weekly restock',
        performedBy: adminUser._id,
        date: new Date()
      },
      {
        inventoryItem: inventoryItems[2]._id,
        type: 'usage',
        quantity: 3,
        reason: 'Soup preparation',
        performedBy: adminUser._id,
        date: new Date()
      }
    ]);
    console.log('✅ Inventory transactions created');

    console.log('\n🎉 All data seeded successfully!');
    console.log('\n📊 Summary:');
    console.log('═══════════════════════════════════════');
    console.log(`📋 Menu Categories: ${categories.length}`);
    console.log(`🍽️  Menu Items: ${menuItems.length}`);
    console.log(`🪑 Tables: ${tables.length}`);
    console.log(`📦 Inventory Items: ${inventoryItems.length}`);
    console.log(`📝 Orders: ${orders.length}`);
    console.log(`💰 Bills: ${bills.length}`);
    console.log(`📈 Inventory Transactions: ${transactions.length}`);
    console.log('═══════════════════════════════════════\n');

    console.log('🔑 Admin Login Credentials:');
    console.log('Email: admin@restaurant.com');
    console.log('Password: admin123');
    console.log('═══════════════════════════════════════\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding data:', error);
    process.exit(1);
  }
};

seedAllData();
