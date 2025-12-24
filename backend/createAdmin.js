const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant-billing');
    console.log('✅ MongoDB Connected');

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@restaurant.com' });
    if (existingAdmin) {
      console.log('⚠️  Admin user already exists');
      console.log('   Email: admin@restaurant.com');
      console.log('   Password: admin123');
      process.exit(0);
    }

    // Create admin user
    const adminUser = new User({
      username: 'admin',
      email: 'admin@restaurant.com',
      password: 'admin123',
      role: 'admin',
      profile: {
        firstName: 'Admin',
        lastName: 'User',
        phone: '+91 9876543210'
      }
    });

    await adminUser.save();
    console.log('✅ Admin user created successfully!');
    console.log('📋 Login Credentials:');
    console.log('═══════════════════════════════════════');
    console.log('Email: admin@restaurant.com');
    console.log('Password: admin123');
    console.log('Role: admin');
    console.log('═══════════════════════════════════════');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin user:', error.message);
    if (error.message.includes('Could not connect to any servers')) {
      console.log('\n🔧 SOLUTION:');
      console.log('1. Go to MongoDB Atlas dashboard: https://www.mongodb.com/atlas');
      console.log('2. Navigate to your cluster → Network Access');
      console.log('3. Add your current IP address to the whitelist');
      console.log('4. Run this script again: node createAdmin.js');
    }
    process.exit(1);
  }
};

createAdmin();
