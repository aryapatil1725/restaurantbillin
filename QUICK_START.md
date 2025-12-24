# ⚡ Quick Start Guide

## 🚀 Your Restaurant System is READY!

Both servers are already running:
- ✅ **Backend**: http://localhost:5000
- ✅ **Frontend**: http://localhost:3001

---

## 🔑 Login Now

### Admin Panel
**URL**: http://localhost:3001/admin-login

```
Email: admin@restaurant.com
Password: admin123
```

### Customer Page
**URL**: http://localhost:3001/customer
(No login required - browse and order)

---

## 📱 What You Can Do Right Now

### As Admin (after login):

1. **View Dashboard**
   - See today's revenue: ₹3,000+
   - 4 orders (3 completed, 1 pending)
   - 12 tables available
   - 3 low stock items

2. **Manage Menu** (http://localhost:3001/menu)
   - View 31 menu items across 8 categories
   - Add new items
   - Edit prices and availability
   - Delete items

3. **View Orders** (http://localhost:3001/orders)
   - See all 4 sample orders
   - Filter by status
   - Search by order number or table

4. **Generate Bills** (http://localhost:3001/billing)
   - 3 bills already generated
   - View completed orders ready for billing
   - Print invoices

5. **Manage Inventory** (http://localhost:3001/inventory)
   - 15 items in stock
   - 3 items showing low stock alerts
   - Add/Edit/Delete items

6. **Visit Customer Page**
   - Click "Customer View" in sidebar
   - See how customers view your menu

### As Customer:

1. **Browse Menu** (http://localhost:3001/customer)
   - See all 31 available menu items
   - Filter by category (8 categories)
   - Search for items
   - Filter vegetarian items

2. **Order Food**
   - Add items to cart
   - Adjust quantities
   - Proceed to checkout
   - Place order

---

## 📊 Sample Data Loaded

✅ **31 Menu Items** including:
- Butter Chicken (₹360)
- Paneer Tikka (₹280)
- Chicken Biryani (₹320)
- Garlic Naan (₹60)
- Mango Lassi (₹100)

✅ **8 Categories**:
- Starters, Main Course, Breads, Rice & Biryani
- Beverages, Desserts, Chinese, Soups

✅ **4 Sample Orders** already created
✅ **3 Bills** generated and paid
✅ **15 Inventory Items** with stock tracking

---

## 🎯 Try These Actions

### Test Menu Management:
1. Go to **Menu** page
2. Click **"+ Add Item"**
3. Fill in:
   - Name: Test Dish
   - Category: Main Course
   - Price: 250
   - Description: A delicious test dish
4. Click **Save**
5. Go to **Customer View** → Item appears!

### Test Inventory:
1. Go to **Inventory** page
2. Click **"+ Add Item"**
3. Fill in:
   - Name: Tomatoes
   - Category: Vegetables
   - Quantity: 50
   - Unit: kg
   - Price: 40
   - Reorder Level: 10
4. Click **Save**
5. See item in inventory list!

### View Customer Experience:
1. Click **"Customer View"** in sidebar
2. Browse the menu
3. Add items to cart
4. Go to checkout
5. See order confirmation

---

## 📁 Important Files

```
Backend:
- backend/.env              → MongoDB connection
- backend/server.js         → Main server
- backend/seedMenu.js       → Reseed menu data
- backend/seedAll.js        → Reseed all data

Frontend:
- frontend/src/config/api.js → API configuration
- frontend/src/App.js        → Main app routing
```

---

## 🔄 Need to Reset Data?

```bash
cd backend

# Reset all data
node seedUsers.js    # Reset users
node seedMenu.js     # Reset menu items
node seedAll.js      # Reset orders, bills, inventory
```

---

## 🛠️ Restart Servers (if needed)

### Backend:
```bash
cd backend
npm start
```

### Frontend:
```bash
cd frontend
npm start
```

---

## 📖 Full Documentation

- **COMPLETE_GUIDE.md** - Comprehensive documentation
- **CHANGES_SUMMARY.md** - Recent changes summary
- **SETUP_COMPLETE.md** - Setup details

---

## ✨ Everything Works!

- ✅ Admin login with authentication
- ✅ Menu management (add/edit/delete)
- ✅ Orders tracking
- ✅ Billing with invoices
- ✅ Inventory management
- ✅ Customer ordering interface
- ✅ All connected to MongoDB
- ✅ Sample data loaded

**Start managing your restaurant now!** 🍽️
