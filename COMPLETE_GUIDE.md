# 🍽️ Restaurant Billing System - Complete Guide

## ✅ Project Status: READY FOR USE!

Your restaurant billing system is fully configured with MongoDB Atlas, sample data, and all features working!

---

## 🚀 Quick Start

### Access the Application

**Frontend (User Interface):**
- URL: http://localhost:3001
- Admin Panel: http://localhost:3001/admin-login
- Customer Page: http://localhost:3001/customer

**Backend API:**
- URL: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

---

## 🔐 Login Credentials

### Admin Access
```
Email: admin@restaurant.com
Password: admin123
Role: Full admin access to all features
```

### Staff Access
```
Email: staff@restaurant.com
Password: staff123
Role: Staff-level access
```

### Customer Access
```
Email: customer@example.com
Password: customer123
Role: Customer ordering interface
```

---

## 📊 Sample Data Available

### Menu Items: 31 items
- **Categories**: 8 (Starters, Main Course, Breads, Rice & Biryani, Beverages, Desserts, Chinese, Soups)
- **Popular Items**: Butter Chicken, Paneer Tikka, Chicken Biryani, Garlic Naan, Chilli Chicken
- **Price Range**: ₹30 - ₹420

### Tables: 12 tables
- Indoor: Tables 1-6
- Outdoor: Tables 7-12
- Capacity: 2-6 people
- Status: Available, Occupied, Reserved

### Orders: 4 sample orders
- Completed: 3 orders with generated bills
- Pending: 1 order in preparation
- Total Revenue: ₹3,000+ from sample orders

### Bills: 3 generated bills
- All linked to completed orders
- Payment methods: Cash, Card, UPI
- Tax calculated at 5%

### Inventory: 15 items
- Categories: Vegetables, Meat, Grains, Dairy, Spices, Herbs, Pantry
- Low Stock Alerts: 3 items (Rice, Cooking Oil, Milk)
- Total Value: ₹50,000+

---

## 📱 Features Overview

### Admin Panel Features

#### 1. Dashboard
- Real-time statistics
- Today's revenue tracking
- Active tables count
- Pending orders overview
- Recent orders list
- Low stock alerts

#### 2. Menu Management
- ✅ View all menu items with categories
- ✅ Add new menu items
- ✅ Edit existing items
- ✅ Delete items
- ✅ Category-based organization
- ✅ Price and availability management
- ✅ Preparation time tracking

#### 3. Orders Management
- ✅ View all orders (completed, pending, preparing)
- ✅ Real-time order status
- ✅ Search by order number or table
- ✅ Order details with itemized list
- ✅ Payment status tracking
- ✅ Order filtering and sorting

#### 4. Billing System
- ✅ Generated bills list
- ✅ View bill details
- ✅ Print invoices
- ✅ Linked to orders
- ✅ Tax calculation (5%)
- ✅ Discount support
- ✅ Payment method tracking
- ✅ Completed orders ready for billing

#### 5. Inventory Management
- ✅ Add new inventory items
- ✅ Edit existing items
- ✅ Delete items
- ✅ Stock level tracking
- ✅ Low stock alerts
- ✅ Multiple units support (kg, g, l, ml, pieces, etc.)
- ✅ Supplier tracking
- ✅ Total value calculation

### Customer Interface Features

#### 1. Browse Menu
- View all available menu items
- Filter by categories
- Search functionality
- Item details and prices

#### 2. Order Placement
- Add items to cart
- Quantity management
- View cart total
- Place orders
- Order confirmation

#### 3. Order Tracking
- View order history
- Track order status
- Order details

---

## 🗂️ Project Structure

```
restaurant-billing/
├── backend/
│   ├── server.js                 # Main server file
│   ├── .env                      # MongoDB connection (✓ Configured)
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── models/
│   │   ├── User.js              # User authentication
│   │   ├── Menu.js              # Menu items & categories
│   │   ├── Order.js             # Orders
│   │   ├── Bill.js              # Bills
│   │   ├── Inventory.js         # Inventory items
│   │   └── Table.js             # Table management
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   ├── menu.js              # Menu CRUD
│   │   ├── orders.js            # Order management
│   │   ├── billing.js           # Billing operations
│   │   ├── inventory.js         # Inventory management
│   │   ├── tables.js            # Table operations
│   │   └── dashboard.js         # Dashboard stats
│   ├── seedUsers.js             # Seed demo users
│   ├── seedMenu.js              # Seed menu data
│   └── seedAll.js               # Seed all sample data
│
└── frontend/
    ├── .env                      # API URL (✓ Configured)
    ├── src/
    │   ├── App.js                # Main app with routing
    │   ├── config/
    │   │   └── api.js            # API configuration (✓ Created)
    │   ├── context/
    │   │   └── AuthContext.js    # Authentication context
    │   ├── components/
    │   │   ├── Sidebar.js        # Admin sidebar
    │   │   ├── Header.js         # Header component
    │   │   └── ...
    │   ├── pages/
    │   │   ├── AdminLogin.js     # Admin login
    │   │   ├── Dashboard.js      # Dashboard (✓ Backend connected)
    │   │   ├── Menu.js           # Menu management (✓ Backend connected)
    │   │   ├── Orders.js         # Order management (✓ Backend connected)
    │   │   ├── Billing.js        # Billing (✓ Backend connected)
    │   │   └── Inventory.js      # Inventory (✓ Backend connected)
    │   └── customer/
    │       ├── pages/
    │       │   ├── UserMenu.js   # Customer menu
    │       │   ├── Cart.js       # Shopping cart
    │       │   └── ...
    │       └── context/
    │           └── CartContext.js # Cart management
    └── package.json
```

---

## 🛠️ API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Menu Management
- `GET /api/menu` - Get all menu items
- `GET /api/menu/categories` - Get all categories
- `GET /api/menu/category/:id` - Get items by category
- `POST /api/menu` - Create menu item
- `PUT /api/menu/:id` - Update menu item
- `DELETE /api/menu/:id` - Delete menu item

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id/status` - Update order status
- `DELETE /api/orders/:id` - Delete order

### Billing
- `GET /api/bills` - Get all bills
- `GET /api/bills/:id` - Get bill by ID
- `POST /api/bills` - Create bill
- `PUT /api/bills/:id/status` - Update bill status

### Inventory
- `GET /api/inventory` - Get all inventory items
- `GET /api/inventory/:id` - Get inventory item
- `POST /api/inventory` - Create inventory item
- `PUT /api/inventory/:id` - Update inventory item
- `DELETE /api/inventory/:id` - Delete inventory item
- `POST /api/inventory/:id/add` - Add stock
- `POST /api/inventory/:id/remove` - Remove stock
- `GET /api/inventory/low-stock` - Get low stock items

### Tables
- `GET /api/tables` - Get all tables
- `POST /api/tables` - Create table
- `PUT /api/tables/:id/status` - Update table status

### Dashboard
- `GET /api/stats` - Get dashboard statistics
- `GET /api/dashboard/revenue` - Get revenue data
- `GET /api/dashboard/top-items` - Get popular items

---

## 💻 Development Commands

### Backend
```bash
cd backend

# Start server (production)
npm start

# Start with auto-reload (development)
npm run dev

# Seed demo users
node seedUsers.js

# Seed menu items
node seedMenu.js

# Seed all sample data (tables, orders, bills, inventory)
node seedAll.js
```

### Frontend
```bash
cd frontend

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

---

## 🔄 Resetting Data

If you want to reset all sample data:

```bash
cd backend

# Re-seed users
node seedUsers.js

# Re-seed menu
node seedMenu.js

# Re-seed orders, bills, inventory, tables
node seedAll.js
```

---

## 🎯 Key Features Working

### ✅ Completed & Tested

1. **Authentication System**
   - Login/logout for admin, staff, and customers
   - JWT token-based authentication
   - Protected routes
   - Role-based access control

2. **Menu Management**
   - Full CRUD operations
   - Category management
   - Search and filter
   - Availability toggle

3. **Order Management**
   - Create orders
   - Status tracking (pending, preparing, ready, served, completed)
   - Payment status
   - Order history

4. **Billing System**
   - Auto bill generation from orders
   - Tax calculation
   - Discount support
   - Print invoices
   - Payment method tracking

5. **Inventory Management**
   - Stock tracking
   - Low stock alerts
   - Add/Edit/Delete items
   - Multiple units support
   - Total value calculation

6. **Dashboard**
   - Real-time statistics
   - Revenue tracking
   - Active tables
   - Low stock alerts
   - Recent orders

---

## 🔒 Security Notes

⚠️ **IMPORTANT FOR PRODUCTION:**

1. **Change JWT Secret**
   ```
   Edit backend/.env
   JWT_SECRET=your-super-secure-secret-key-here
   ```

2. **Change Default Passwords**
   - Admin, staff, and customer passwords should be changed
   - Use strong, unique passwords

3. **Database Security**
   - MongoDB Atlas connection is already secure with authentication
   - Keep your connection string private
   - Never commit `.env` files to version control

4. **CORS Configuration**
   - Update CORS settings in `server.js` for production domains

---

## 📞 Support & Troubleshooting

### Common Issues

**Backend won't start:**
- Check if MongoDB connection string is correct in `.env`
- Ensure port 5000 is not in use
- Run `npm install` in backend directory

**Frontend won't start:**
- Check if port 3000/3001 is available
- Run `npm install` in frontend directory
- Verify `REACT_APP_API_URL` in frontend/.env

**Database connection errors:**
- Verify MongoDB Atlas cluster is running
- Check network/firewall settings
- Ensure IP address is whitelisted in MongoDB Atlas

**API calls failing:**
- Verify backend server is running
- Check browser console for errors
- Verify API URL in frontend/.env

---

## 🎉 What's Next?

Your restaurant system is fully functional! Here are some suggestions for enhancements:

1. **Reports & Analytics**
   - Sales reports
   - Revenue analytics
   - Popular items analysis
   - Staff performance

2. **Advanced Features**
   - Table QR codes for customer ordering
   - Real-time kitchen display
   - SMS/Email notifications
   - Online payments integration

3. **Mobile App**
   - React Native mobile app
   - Customer mobile ordering
   - Staff mobile management

4. **Integrations**
   - Payment gateways (Razorpay, Stripe)
   - SMS gateways
   - Email services
   - Printer integration

---

## 📄 License

This project is created for educational purposes.

---

## 🙏 Credits

Built with:
- **Frontend**: React 18, Material-UI, Axios
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Authentication**: JWT, bcryptjs
- **Database**: MongoDB Atlas

---

**Happy Restaurant Managing! 🍴**

For any questions or issues, refer to the documentation or check the code comments.
