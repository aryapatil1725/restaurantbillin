CREATE DATABASE IF NOT EXISTS restaurant_billing;
USE restaurant_billing;

CREATE TABLE IF NOT EXISTS menu_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    table_number INT NOT NULL,
    total_amount DECIMAL(10, 2) NOT NULL,
    status ENUM('pending', 'completed', 'cancelled') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,
    menu_item_id INT NOT NULL,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (menu_item_id) REFERENCES menu_items(id) ON DELETE CASCADE
);

INSERT INTO menu_items (name, description, price, category) VALUES
('Chicken Biryani', 'Fragrant rice with spiced chicken', 250.00, 'Main Course'),
('Paneer Butter Masala', 'Creamy tomato curry with paneer', 200.00, 'Main Course'),
('Dal Tadka', 'Yellow lentils with tempering', 120.00, 'Dal'),
('Naan', 'Soft Indian bread', 40.00, 'Bread'),
('Chicken Tikka', 'Grilled marinated chicken', 180.00, 'Starter'),
('Samosa', 'Deep fried pastry with filling', 30.00, 'Starter'),
('Masala Chai', 'Spiced Indian tea', 25.00, 'Beverages'),
('Lassi', 'Yogurt based drink', 60.00, 'Beverages');