# Restaurant Billing System

A comprehensive restaurant management system with admin panel and customer-facing interface built with React, Node.js, and MongoDB.

## Features

### Admin Panel
- **Dashboard**: Real-time statistics and revenue overview
- **Menu Management**: Full CRUD operations for menu items and categories
- **Order Management**: Track orders with status updates
- **Table Management**: Table status tracking and reservations
- **Inventory Management**: Stock tracking with low-stock alerts
- **Billing System**: Invoice generation and payment processing

### Customer Interface
- **Menu Browsing**: Searchable menu with categories and filters
- **Shopping Cart**: Add/remove items with quantity management
- **Order Placement**: Easy checkout process
- **Order History**: View past orders and status

## Technology Stack

### Frontend
- React 18
- React Router
- Material-UI
- Axios for API calls

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT Authentication
- Multer for file uploads

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL server
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Install nodemon for development:
```bash
npm install nodemon --save-dev
```

4. Set up MySQL database:
```bash
# Login to MySQL
mysql -u root -p

# Run the database script
source database.sql
```

5. Configure environment variables:
- Update `.env` file with your MySQL credentials
- Default configuration:
  - DB_HOST=localhost
  - DB_USER=root
  - DB_PASSWORD=
  - DB_NAME=restaurant_billing
  - PORT=5000

6. Start the server:
```bash
npm run dev  # For development with nodemon
# or
npm start    # For production
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install missing React dependencies:
```bash
npm install react react-dom react-scripts
```

3. Start the React application:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

## Project Structure

```
restaurant-billing/
├── backend/
│   ├── server.js          # Express server
│   ├── database.sql       # MySQL database schema
│   ├── .env              # Environment variables
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js
    │   ├── pages/
    │   │   ├── Dashboard.js
    │   │   ├── Menu.js
    │   │   ├── Orders.js
    │   │   └── Billing.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    └── package.json
```

## API Endpoints

### Menu Items
- `GET /api/menu` - Get all menu items
- `POST /api/menu` - Add new menu item
- `PUT /api/menu/:id` - Update menu item
- `DELETE /api/menu/:id` - Delete menu item

### Orders
- `GET /api/orders` - Get all orders with items
- `POST /api/orders` - Create new order

### Test
- `GET /api/test` - Test server connection

## Database Schema

### Tables
1. **menu_items**: Store restaurant menu items
2. **orders**: Store order information
3. **order_items**: Store individual items in each order

## Usage

1. **Menu Management**: Add your restaurant's menu items with prices and categories
2. **Order Taking**: Create orders for different tables with multiple items
3. **Billing**: Generate bills for completed orders with GST calculation
4. **Dashboard**: Monitor daily sales and order statistics

## Development Notes

- Frontend runs on port 3000
- Backend runs on port 5000
- CORS is configured to allow frontend-backend communication
- Sample menu items are included in the database script

## Future Enhancements

- User authentication
- Payment integration
- Inventory management
- Report generation
- Customer management
- Order status updates

## License

This project is created for educational purposes as a college project.