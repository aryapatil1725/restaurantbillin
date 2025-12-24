const mongoose = require('mongoose');
const { MenuItem, Category } = require('./models/Menu');
require('dotenv').config();

// Random food image URLs for different categories
const foodImages = {
  'Appetizers': [
    'https://images.unsplash.com/photo-1703222272793-8a2e5ee5a7aa?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1681459087338-df1348bbf8c7?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop'
  ],
  'Main Course': [
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1563379091339-03246963d278?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1563469513789-7445a6aa11b6?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=300&fit=crop'
  ],
  'Beverages': [
    'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1526424382096-74a93e105682?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1606906582066-e748972483f4?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&h=300&fit=crop'
  ],
  'Desserts': [
    'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1563729784474-d77db57979da?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1488900128323-21503983a07a?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1421745328028-7d06b9c931a7?w=400&h=300&fit=crop'
  ],
  'Soups': [
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop'
  ],
  'Salads': [
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop'
  ],
  'Breads': [
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1599503916534-971c6136a952?w=400&h=300&fit=crop'
  ],
  'Rice': [
    'https://images.unsplash.com/photo-1536304993881-ff1e9d68db85?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1563379091339-03246963d278?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop'
  ]
};

const getRandomImage = (category) => {
  const images = foodImages[category] || foodImages['Main Course'];
  return images[Math.floor(Math.random() * images.length)];
};

const addImagesToMenu = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Get all categories to map them
    const categories = await Category.find({});
    const categoryMap = {};
    categories.forEach(cat => {
      categoryMap[cat._id.toString()] = cat.name;
    });

    const menuItems = await MenuItem.find({});
    console.log(`Found ${menuItems.length} menu items`);

    let updatedCount = 0;
    
    for (const item of menuItems) {
      if (!item.image) {
        // Get category name from the ObjectId
        const categoryName = categoryMap[item.category.toString()];
        const randomImage = getRandomImage(categoryName);
        item.image = randomImage;
        await item.save();
        updatedCount++;
        console.log(`Updated: ${item.name} (${categoryName}) with image: ${randomImage}`);
      }
    }

    console.log(`\n✅ Successfully added images to ${updatedCount} menu items`);
    
  } catch (error) {
    console.error('Error:', error);
  } finally {
    await mongoose.connection.close();
  }
};

addImagesToMenu();