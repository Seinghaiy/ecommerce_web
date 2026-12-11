SET NAMES utf8mb4;

-- Each product has an image file in frontend/assets/images/products/
INSERT IGNORE INTO products (id, name, category, price, rating, stock, featured, image, description) VALUES
(1, 'Wireless Headphones', 'Electronics', 59.99, 4.6, 50, TRUE, 'headphones.png', 'Comfortable over-ear headphones with clear sound and long battery life.'),
(2, 'Smart Watch', 'Electronics', 89.00, 4.4, 50, TRUE, 'watch.png', 'Track your steps, time and notifications from your wrist.'),
(3, 'Bluetooth Speaker', 'Electronics', 34.50, 4.2, 50, FALSE, 'speaker.png', 'Small portable speaker with strong sound for home or travel.'),
(4, 'Cotton T-Shirt', 'Fashion', 12.99, 4.3, 50, TRUE, 'tshirt.png', 'Soft cotton T-shirt for everyday wear.'),
(5, 'Running Shoes', 'Fashion', 49.90, 4.7, 50, TRUE, 'shoes.png', 'Light shoes with a cushioned sole for walking and running.'),
(6, 'Travel Backpack', 'Fashion', 39.00, 4.5, 50, FALSE, 'backpack.png', 'Roomy backpack with space for a laptop and daily items.'),
(7, 'Desk Lamp', 'Home', 22.75, 4.1, 50, FALSE, 'lamp.png', 'Simple desk lamp that gives warm light for study and work.'),
(8, 'Coffee Mug', 'Home', 8.50, 4.8, 50, TRUE, 'mug.png', 'Ceramic mug that keeps your drink warm.'),
(9, 'Football', 'Sports', 18.00, 4.4, 50, FALSE, 'ball.png', 'Durable ball for training and friendly matches.'),
(10, 'Water Bottle', 'Sports', 10.25, 4.6, 50, TRUE, 'bottle.png', 'Reusable bottle for the gym, school or office.');
