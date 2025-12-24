const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

const seedUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant-billing');
    console.log('MongoDB Connected');

    // Clear existing users (optional - remove this in production)
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Create demo admin user
    const adminUser = new User({
      username: 'admin',
      email: 'admin@restaurant.com',
      password: 'admin123', // Will be hashed automatically
      role: 'admin',
      profile: {
        firstName: 'Admin',
        lastName: 'User',
        phone: '+91 9876543210'
      }
    });

    await adminUser.save();
    console.log('✅ Admin user created:');
    console.log('   Email: admin@restaurant.com');
    console.log('   Password: admin123');

    // Create demo customer user
    const customerUser = new User({
      username: 'customer',
      email: 'customer@example.com',
      password: 'customer123', // Will be hashed automatically
      role: 'customer',
      profile: {
        firstName: 'John',
        lastName: 'Doe',
        phone: '+91 9123456789',
        address: '123 Main Street, Mumbai'
      }
    });

    await customerUser.save();
    console.log('✅ Customer user created:');
    console.log('   Email: customer@example.com');
    console.log('   Password: customer123');

    // Create demo staff user
    const staffUser = new User({
      username: 'staff',
      email: 'staff@restaurant.com',
      password: 'staff123',
      role: 'staff',
      profile: {
        firstName: 'Staff',
        lastName: 'Member',
        phone: '+91 9111111111'
      }
    });

    await staffUser.save();
    console.log('✅ Staff user created:');
    console.log('   Email: staff@restaurant.com');
    console.log('   Password: staff123');

    console.log('\n🎉 Demo users created successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('═══════════════════════════════════════');
    console.log('ADMIN:');
    console.log('  Email: admin@restaurant.com');
    console.log('  Password: admin123');
    console.log('');
    console.log('CUSTOMER:');
    console.log('  Email: customer@example.com');
    console.log('  Password: customer123');
    console.log('');
    console.log('STAFF:');
    console.log('  Email: staff@restaurant.com');
    console.log('  Password: staff123');
    console.log('═══════════════════════════════════════\n');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding users:', error);
    process.exit(1);
  }
};

seedUsers();
