const mongoose = require('mongoose');
const { Category, MenuItem } = require('./models/Menu');
require('dotenv').config();

const seedMenu = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant-billing');
    console.log('MongoDB Connected');

    // Clear existing data
    await Category.deleteMany({});
    await MenuItem.deleteMany({});
    console.log('Cleared existing menu data');

    // Create Categories
    const categories = await Category.insertMany([
      { name: 'Starters', description: 'Appetizers and starters', isActive: true },
      { name: 'Main Course', description: 'Main dishes', isActive: true },
      { name: 'Breads', description: 'Indian breads', isActive: true },
      { name: 'Rice & Biryani', description: 'Rice dishes and biryanis', isActive: true },
      { name: 'Beverages', description: 'Drinks and beverages', isActive: true },
      { name: 'Desserts', description: 'Sweet dishes', isActive: true },
      { name: 'Chinese', description: 'Chinese cuisine', isActive: true },
      { name: 'Soups', description: 'Hot soups', isActive: true }
    ]);

    console.log('✅ Categories created');

    // Find category IDs
    const startersCat = categories.find(c => c.name === 'Starters')._id;
    const mainCourseCat = categories.find(c => c.name === 'Main Course')._id;
    const breadsCat = categories.find(c => c.name === 'Breads')._id;
    const riceCat = categories.find(c => c.name === 'Rice & Biryani')._id;
    const beveragesCat = categories.find(c => c.name === 'Beverages')._id;
    const dessertsCat = categories.find(c => c.name === 'Desserts')._id;
    const chineseCat = categories.find(c => c.name === 'Chinese')._id;
    const soupsCat = categories.find(c => c.name === 'Soups')._id;

    // Create Menu Items
    const menuItems = [
      // Starters
      {
        name: 'Paneer Tikka',
        description: 'Marinated cottage cheese cubes grilled in tandoor with spices',
        price: 280,
        category: startersCat,
        isAvailable: true,
        isPopular: true,
        preparationTime: 20,
        dietary: ['vegetarian']
      },
      {
        name: 'Chicken Tikka',
        description: 'Boneless chicken marinated in yogurt and spices, grilled to perfection',
        price: 320,
        category: startersCat,
        isAvailable: true,
        isPopular: true,
        preparationTime: 25
      },
      {
        name: 'Veg Spring Rolls',
        description: 'Crispy rolls filled with mixed vegetables',
        price: 180,
        category: startersCat,
        isAvailable: true,
        preparationTime: 15,
        dietary: ['vegetarian']
      },
      {
        name: 'Chicken Wings',
        description: 'Spicy chicken wings with special sauce',
        price: 260,
        category: startersCat,
        isAvailable: true,
        preparationTime: 20
      },

      // Main Course
      {
        name: 'Butter Chicken',
        description: 'Tender chicken pieces cooked in creamy tomato gravy',
        price: 360,
        category: mainCourseCat,
        isAvailable: true,
        isPopular: true,
        preparationTime: 30,
        
      },
      {
        name: 'Dal Makhani',
        description: 'Black lentils slow-cooked with butter and cream',
        price: 220,
        category: mainCourseCat,
        isAvailable: true,
        isPopular: true,
        preparationTime: 25,
        dietary: ['vegetarian']
      },
      {
        name: 'Palak Paneer',
        description: 'Cottage cheese in spinach gravy with aromatic spices',
        price: 240,
        category: mainCourseCat,
        isAvailable: true,
        preparationTime: 25,
        dietary: ['vegetarian']
      },
      {
        name: 'Mutton Rogan Josh',
        description: 'Tender mutton cooked in aromatic Kashmiri spices',
        price: 420,
        category: mainCourseCat,
        isAvailable: true,
        preparationTime: 40,
        
      },
      {
        name: 'Kadai Paneer',
        description: 'Cottage cheese with bell peppers in spicy tomato gravy',
        price: 260,
        category: mainCourseCat,
        isAvailable: true,
        preparationTime: 25,
        dietary: ['vegetarian']
      },

      // Breads
      {
        name: 'Butter Naan',
        description: 'Soft leavened bread with butter',
        price: 50,
        category: breadsCat,
        isAvailable: true,
        preparationTime: 10,
        dietary: ['vegetarian']
      },
      {
        name: 'Garlic Naan',
        description: 'Naan topped with fresh garlic and coriander',
        price: 60,
        category: breadsCat,
        isAvailable: true,
        isPopular: true,
        preparationTime: 10,
        dietary: ['vegetarian']
      },
      {
        name: 'Tandoori Roti',
        description: 'Whole wheat bread cooked in tandoor',
        price: 30,
        category: breadsCat,
        isAvailable: true,
        preparationTime: 8,
        dietary: ['vegetarian', 'vegan']
      },
      {
        name: 'Cheese Naan',
        description: 'Naan stuffed with cheese',
        price: 80,
        category: breadsCat,
        isAvailable: true,
        preparationTime: 12,
        dietary: ['vegetarian']
      },

      // Rice & Biryani
      {
        name: 'Chicken Biryani',
        description: 'Fragrant basmati rice with marinated chicken and spices',
        price: 320,
        category: riceCat,
        isAvailable: true,
        isPopular: true,
        preparationTime: 35,
        
      },
      {
        name: 'Veg Biryani',
        description: 'Aromatic rice with mixed vegetables and spices',
        price: 240,
        category: riceCat,
        isAvailable: true,
        preparationTime: 30,
        dietary: ['vegetarian']
      },
      {
        name: 'Jeera Rice',
        description: 'Steamed basmati rice with cumin seeds',
        price: 120,
        category: riceCat,
        isAvailable: true,
        preparationTime: 15,
        dietary: ['vegetarian', 'vegan']
      },
      {
        name: 'Mutton Biryani',
        description: 'Tender mutton pieces with fragrant basmati rice',
        price: 400,
        category: riceCat,
        isAvailable: true,
        preparationTime: 40,
        
      },

      // Beverages
      {
        name: 'Mango Lassi',
        description: 'Refreshing yogurt drink with mango',
        price: 100,
        category: beveragesCat,
        isAvailable: true,
        preparationTime: 5,
        dietary: ['vegetarian']
      },
      {
        name: 'Fresh Lime Soda',
        description: 'Refreshing lime soda, sweet or salty',
        price: 60,
        category: beveragesCat,
        isAvailable: true,
        preparationTime: 5,
        dietary: ['vegetarian', 'vegan']
      },
      {
        name: 'Masala Chai',
        description: 'Traditional Indian tea with spices',
        price: 40,
        category: beveragesCat,
        isAvailable: true,
        preparationTime: 5,
        dietary: ['vegetarian']
      },
      {
        name: 'Cold Coffee',
        description: 'Chilled coffee with ice cream',
        price: 120,
        category: beveragesCat,
        isAvailable: true,
        preparationTime: 5,
        dietary: ['vegetarian']
      },

      // Desserts
      {
        name: 'Gulab Jamun',
        description: 'Soft milk dumplings in rose-flavored syrup',
        price: 80,
        category: dessertsCat,
        isAvailable: true,
        preparationTime: 5,
        dietary: ['vegetarian']
      },
      {
        name: 'Ras Malai',
        description: 'Cottage cheese patties in sweetened milk',
        price: 100,
        category: dessertsCat,
        isAvailable: true,
        preparationTime: 5,
        dietary: ['vegetarian']
      },
      {
        name: 'Ice Cream (Vanilla/Chocolate)',
        description: 'Premium ice cream, choice of flavor',
        price: 90,
        category: dessertsCat,
        isAvailable: true,
        preparationTime: 2,
        dietary: ['vegetarian']
      },

      // Chinese
      {
        name: 'Veg Manchurian',
        description: 'Vegetable dumplings in spicy sauce',
        price: 200,
        category: chineseCat,
        isAvailable: true,
        preparationTime: 20,
        dietary: ['vegetarian']
      },
      {
        name: 'Chicken Fried Rice',
        description: 'Wok-tossed rice with chicken and vegetables',
        price: 220,
        category: chineseCat,
        isAvailable: true,
        preparationTime: 20,
        
      },
      {
        name: 'Hakka Noodles',
        description: 'Stir-fried noodles with vegetables',
        price: 180,
        category: chineseCat,
        isAvailable: true,
        preparationTime: 18,
        dietary: ['vegetarian']
      },
      {
        name: 'Chilli Chicken',
        description: 'Spicy chicken in Indo-Chinese sauce',
        price: 280,
        category: chineseCat,
        isAvailable: true,
        isPopular: true,
        preparationTime: 25,
        
      },

      // Soups
      {
        name: 'Tomato Soup',
        description: 'Classic creamy tomato soup',
        price: 100,
        category: soupsCat,
        isAvailable: true,
        preparationTime: 10,
        dietary: ['vegetarian']
      },
      {
        name: 'Hot & Sour Soup',
        description: 'Spicy and tangy Chinese soup',
        price: 120,
        category: soupsCat,
        isAvailable: true,
        preparationTime: 12,
        dietary: ['vegetarian']
      },
      {
        name: 'Chicken Sweet Corn Soup',
        description: 'Sweet corn soup with chicken',
        price: 140,
        category: soupsCat,
        isAvailable: true,
        preparationTime: 15,
        
      }
    ];

    await MenuItem.insertMany(menuItems);
    console.log(`✅ ${menuItems.length} menu items created`);

    console.log('\n🎉 Menu data seeded successfully!');
    console.log(`\n📊 Summary:`);
    console.log(`   Categories: ${categories.length}`);
    console.log(`   Menu Items: ${menuItems.length}`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding menu:', error);
    process.exit(1);
  }
};

seedMenu();
