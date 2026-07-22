-- Run this file once to set up the database, tables, and some sample data.
-- Example: mysql -u root -p < sql/schema.sql

CREATE DATABASE IF NOT EXISTS ecommerce_catalog;
USE ecommerce_catalog;

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE
);

-- Products table, linked to categories via a foreign key
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  category_id INT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_category
    FOREIGN KEY (category_id) REFERENCES categories(id)
    ON DELETE SET NULL,
  INDEX idx_product_name (name),
  INDEX idx_category_id (category_id)
);

-- Sample categories
INSERT INTO categories (name) VALUES
  ('Electronics'),
  ('Clothing'),
  ('Home & Kitchen'),
  ('Books');

-- Sample products
INSERT INTO products (name, description, price, stock, category_id) VALUES
  ('Wireless Mouse', 'Ergonomic wireless mouse with USB receiver', 599.00, 120, 1),
  ('Bluetooth Headphones', 'Over-ear headphones with noise cancellation', 2499.00, 45, 1),
  ('Cotton T-Shirt', 'Plain round-neck cotton t-shirt', 399.00, 200, 2),
  ('Denim Jacket', 'Classic blue denim jacket', 1899.00, 30, 2),
  ('Non-Stick Frying Pan', '28cm non-stick frying pan', 899.00, 60, 3),
  ('Ceramic Mug Set', 'Set of 4 ceramic coffee mugs', 449.00, 80, 3),
  ('The Pragmatic Programmer', 'Classic software engineering book', 799.00, 25, 4),
  ('Atomic Habits', 'Bestselling book on building good habits', 349.00, 100, 4);
