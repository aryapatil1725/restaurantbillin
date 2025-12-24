// Dummy data for restaurant billing system demo

export const menuItems = [
  // Starters
  {
    id: 1,
    name: "Paneer Tikka",
    description: "Marinated cottage cheese cubes grilled to perfection with bell peppers and onions",
    price: 280,
    category: "Starter",
    available: true,
    preparationTime: 15,
    isVeg: true,
    isPopular: true,
    stock: 25
  },
  {
    id: 2,
    name: "Chicken Wings",
    description: "Spicy buffalo wings served with ranch dipping sauce",
    price: 320,
    category: "Starter",
    available: true,
    preparationTime: 12,
    isVeg: false,
    isPopular: true,
    stock: 18
  },
  {
    id: 3,
    name: "Stuffed Mushrooms",
    description: "Button mushrooms stuffed with herbs and cheese",
    price: 250,
    category: "Starter",
    available: true,
    preparationTime: 10,
    isVeg: true,
    isPopular: false,
    stock: 15
  },
  {
    id: 4,
    name: "Fish Fingers",
    description: "Crispy battered fish strips with tartar sauce",
    price: 340,
    category: "Starter",
    available: true,
    preparationTime: 8,
    isVeg: false,
    isPopular: false,
    stock: 12
  },

  // Main Course
  {
    id: 5,
    name: "Butter Chicken",
    description: "Creamy tomato-based curry with tender chicken pieces",
    price: 420,
    category: "Main Course",
    available: true,
    preparationTime: 25,
    isVeg: false,
    isPopular: true,
    stock: 30
  },
  {
    id: 6,
    name: "Paneer Butter Masala",
    description: "Rich and creamy cottage cheese curry in tomato gravy",
    price: 380,
    category: "Main Course",
    available: true,
    preparationTime: 20,
    isVeg: true,
    isPopular: true,
    stock: 22
  },
  {
    id: 7,
    name: "Grilled Salmon",
    description: "Fresh Atlantic salmon grilled with herbs and lemon",
    price: 680,
    category: "Main Course",
    available: true,
    preparationTime: 18,
    isVeg: false,
    isPopular: false,
    stock: 8
  },
  {
    id: 8,
    name: "Vegetable Biryani",
    description: "Aromatic basmati rice with mixed vegetables and spices",
    price: 350,
    category: "Main Course",
    available: true,
    preparationTime: 30,
    isVeg: true,
    isPopular: true,
    stock: 20
  },
  {
    id: 9,
    name: "Chicken Biryani",
    description: "Fragrant basmati rice layered with tender chicken and spices",
    price: 420,
    category: "Main Course",
    available: true,
    preparationTime: 35,
    isVeg: false,
    isPopular: true,
    stock: 25
  },

  // Dal & Curry
  {
    id: 10,
    name: "Dal Makhani",
    description: "Creamy black lentils slow-cooked with butter and cream",
    price: 280,
    category: "Dal",
    available: true,
    preparationTime: 15,
    isVeg: true,
    isPopular: true,
    stock: 30
  },
  {
    id: 11,
    name: "Dal Tadka",
    description: "Yellow lentils tempered with cumin and garlic",
    price: 220,
    category: "Dal",
    available: true,
    preparationTime: 12,
    isVeg: true,
    isPopular: false,
    stock: 35
  },

  // Bread
  {
    id: 12,
    name: "Garlic Naan",
    description: "Soft Indian bread topped with garlic and cilantro",
    price: 80,
    category: "Bread",
    available: true,
    preparationTime: 8,
    isVeg: true,
    isPopular: true,
    stock: 50
  },
  {
    id: 13,
    name: "Butter Roti",
    description: "Whole wheat flatbread with a touch of butter",
    price: 60,
    category: "Bread",
    available: true,
    preparationTime: 5,
    isVeg: true,
    isPopular: true,
    stock: 60
  },
  {
    id: 14,
    name: "Cheese Naan",
    description: "Naan stuffed with melted cheese",
    price: 120,
    category: "Bread",
    available: true,
    preparationTime: 10,
    isVeg: true,
    isPopular: false,
    stock: 25
  },

  // Beverages
  {
    id: 15,
    name: "Fresh Lime Soda",
    description: "Refreshing lime juice with soda and mint",
    price: 80,
    category: "Beverages",
    available: true,
    preparationTime: 3,
    isVeg: true,
    isPopular: true,
    stock: 40
  },
  {
    id: 16,
    name: "Mango Lassi",
    description: "Creamy yogurt drink with fresh mango pulp",
    price: 120,
    category: "Beverages",
    available: true,
    preparationTime: 5,
    isVeg: true,
    isPopular: true,
    stock: 20
  },
  {
    id: 17,
    name: "Coffee",
    description: "Freshly brewed coffee served hot",
    price: 90,
    category: "Beverages",
    available: true,
    preparationTime: 5,
    isVeg: true,
    isPopular: false,
    stock: 100
  },
  {
    id: 18,
    name: "Masala Chai",
    description: "Traditional Indian spiced tea",
    price: 60,
    category: "Beverages",
    available: true,
    preparationTime: 5,
    isVeg: true,
    isPopular: true,
    stock: 100
  },

  // Desserts
  {
    id: 19,
    name: "Gulab Jamun",
    description: "Sweet milk dumplings in cardamom syrup (2 pieces)",
    price: 120,
    category: "Dessert",
    available: true,
    preparationTime: 5,
    isVeg: true,
    isPopular: true,
    stock: 30
  },
  {
    id: 20,
    name: "Ice Cream",
    description: "Vanilla ice cream with chocolate sauce",
    price: 100,
    category: "Dessert",
    available: true,
    preparationTime: 2,
    isVeg: true,
    isPopular: false,
    stock: 15
  }
];

export const orders = [
  {
    id: 1001,
    table_number: 5,
    status: 'completed',
    total_amount: 850,
    created_at: '2025-09-29T14:30:00Z',
    items: [
      { name: 'Butter Chicken', quantity: 1, price: 420 },
      { name: 'Garlic Naan', quantity: 2, price: 80 },
      { name: 'Dal Makhani', quantity: 1, price: 280 },
      { name: 'Mango Lassi', quantity: 1, price: 120 }
    ]
  },
  {
    id: 1002,
    table_number: 2,
    status: 'pending',
    total_amount: 560,
    created_at: '2025-09-29T15:45:00Z',
    items: [
      { name: 'Paneer Tikka', quantity: 1, price: 280 },
      { name: 'Paneer Butter Masala', quantity: 1, price: 380 },
      { name: 'Butter Roti', quantity: 2, price: 60 }
    ]
  },
  {
    id: 1003,
    table_number: 8,
    status: 'completed',
    total_amount: 1240,
    created_at: '2025-09-29T16:20:00Z',
    items: [
      { name: 'Chicken Biryani', quantity: 2, price: 420 },
      { name: 'Chicken Wings', quantity: 1, price: 320 },
      { name: 'Fresh Lime Soda', quantity: 2, price: 80 },
      { name: 'Gulab Jamun', quantity: 1, price: 120 }
    ]
  },
  {
    id: 1004,
    table_number: 12,
    status: 'pending',
    total_amount: 720,
    created_at: '2025-09-29T17:00:00Z',
    items: [
      { name: 'Grilled Salmon', quantity: 1, price: 680 },
      { name: 'Coffee', quantity: 1, price: 90 }
    ]
  },
  {
    id: 1005,
    table_number: 3,
    status: 'completed',
    total_amount: 940,
    created_at: '2025-09-29T13:15:00Z',
    items: [
      { name: 'Vegetable Biryani', quantity: 2, price: 350 },
      { name: 'Stuffed Mushrooms', quantity: 1, price: 250 },
      { name: 'Masala Chai', quantity: 2, price: 60 },
      { name: 'Ice Cream', quantity: 1, price: 100 }
    ]
  }
];

export const tables = [
  { id: 1, number: 1, capacity: 2, status: 'available' },
  { id: 2, number: 2, capacity: 4, status: 'occupied' },
  { id: 3, number: 3, capacity: 4, status: 'available' },
  { id: 4, number: 4, capacity: 6, status: 'reserved' },
  { id: 5, number: 5, capacity: 4, status: 'available' },
  { id: 6, number: 6, capacity: 2, status: 'occupied' },
  { id: 7, number: 7, capacity: 8, status: 'available' },
  { id: 8, number: 8, capacity: 4, status: 'occupied' },
  { id: 9, number: 9, capacity: 2, status: 'available' },
  { id: 10, number: 10, capacity: 6, status: 'cleaning' },
  { id: 11, number: 11, capacity: 4, status: 'available' },
  { id: 12, number: 12, capacity: 4, status: 'occupied' }
];

export const inventory = [
  {
    id: 1,
    name: "Chicken Breast",
    category: "Meat",
    currentStock: 25,
    minStock: 10,
    maxStock: 50,
    unit: "kg",
    unitPrice: 280,
    supplier: "Fresh Meat Co.",
    lastUpdated: "2025-09-29T10:00:00Z",
    status: "good"
  },
  {
    id: 2,
    name: "Paneer",
    category: "Dairy",
    currentStock: 15,
    minStock: 8,
    maxStock: 30,
    unit: "kg",
    unitPrice: 320,
    supplier: "Dairy Fresh",
    lastUpdated: "2025-09-29T09:30:00Z",
    status: "good"
  },
  {
    id: 3,
    name: "Basmati Rice",
    category: "Grains",
    currentStock: 50,
    minStock: 20,
    maxStock: 100,
    unit: "kg",
    unitPrice: 180,
    supplier: "Grain Traders",
    lastUpdated: "2025-09-29T08:00:00Z",
    status: "good"
  },
  {
    id: 4,
    name: "Tomatoes",
    category: "Vegetables",
    currentStock: 8,
    minStock: 15,
    maxStock: 40,
    unit: "kg",
    unitPrice: 60,
    supplier: "Farm Fresh",
    lastUpdated: "2025-09-29T11:00:00Z",
    status: "low"
  },
  {
    id: 5,
    name: "Onions",
    category: "Vegetables",
    currentStock: 30,
    minStock: 20,
    maxStock: 60,
    unit: "kg",
    unitPrice: 40,
    supplier: "Farm Fresh",
    lastUpdated: "2025-09-29T11:00:00Z",
    status: "good"
  },
  {
    id: 6,
    name: "Salmon Fillet",
    category: "Seafood",
    currentStock: 3,
    minStock: 5,
    maxStock: 15,
    unit: "kg",
    unitPrice: 1200,
    supplier: "Ocean Fresh",
    lastUpdated: "2025-09-29T07:00:00Z",
    status: "critical"
  },
  {
    id: 7,
    name: "Cooking Oil",
    category: "Condiments",
    currentStock: 20,
    minStock: 10,
    maxStock: 40,
    unit: "liters",
    unitPrice: 150,
    supplier: "Oil Mills",
    lastUpdated: "2025-09-29T12:00:00Z",
    status: "good"
  },
  {
    id: 8,
    name: "Black Lentils",
    category: "Grains",
    currentStock: 12,
    minStock: 8,
    maxStock: 25,
    unit: "kg",
    unitPrice: 200,
    supplier: "Grain Traders",
    lastUpdated: "2025-09-29T10:30:00Z",
    status: "good"
  },
  {
    id: 9,
    name: "Garlic",
    category: "Vegetables",
    currentStock: 5,
    minStock: 3,
    maxStock: 10,
    unit: "kg",
    unitPrice: 200,
    supplier: "Spice Garden",
    lastUpdated: "2025-09-29T09:00:00Z",
    status: "good"
  },
  {
    id: 10,
    name: "Fresh Cream",
    category: "Dairy",
    currentStock: 2,
    minStock: 5,
    maxStock: 15,
    unit: "liters",
    unitPrice: 300,
    supplier: "Dairy Fresh",
    lastUpdated: "2025-09-29T08:30:00Z",
    status: "low"
  }
];

export const stats = {
  totalOrders: orders.length,
  totalRevenue: orders.reduce((sum, order) => sum + order.total_amount, 0),
  todayRevenue: orders
    .filter(order => new Date(order.created_at).toDateString() === new Date().toDateString())
    .reduce((sum, order) => sum + order.total_amount, 0),
  pendingOrders: orders.filter(order => order.status === 'pending').length,
  completedOrders: orders.filter(order => order.status === 'completed').length,
  menuItems: menuItems.length,
  activeTables: tables.filter(table => table.status === 'occupied').length,
  availableTables: tables.filter(table => table.status === 'available').length,
  avgOrderValue: orders.length > 0 ? orders.reduce((sum, order) => sum + order.total_amount, 0) / orders.length : 0
};

export const categories = [
  { id: 1, name: 'Starter', icon: '🥗', color: '#ff9800' },
  { id: 2, name: 'Main Course', icon: '🍛', color: '#2196f3' },
  { id: 3, name: 'Dal', icon: '🍲', color: '#4caf50' },
  { id: 4, name: 'Bread', icon: '🥖', color: '#795548' },
  { id: 5, name: 'Beverages', icon: '🥤', color: '#00bcd4' },
  { id: 6, name: 'Dessert', icon: '🍰', color: '#e91e63' }
];