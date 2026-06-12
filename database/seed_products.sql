-- ShopEase seed data with working image URLs
-- Run in MySQL Workbench or: mysql -u root -p shopease_db < database/seed_products.sql

USE shopease_db;

-- Fix category images (replace broken /images/ paths)
UPDATE categories SET image_url = 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=300&fit=crop', is_active = 1 WHERE name = 'Electronics';
UPDATE categories SET image_url = 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=300&fit=crop', is_active = 1 WHERE name = 'Fashion';
UPDATE categories SET image_url = 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=300&h=300&fit=crop', is_active = 1 WHERE name = 'Home & Kitchen';
UPDATE categories SET image_url = 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop', is_active = 1 WHERE name = 'Books';
UPDATE categories SET image_url = 'https://images.unsplash.com/photo-1461896836934-ff606ba7601c?w=300&h=300&fit=crop', is_active = 1 WHERE name = 'Sports';

INSERT IGNORE INTO categories (name, description, image_url, is_active) VALUES
('Electronics', 'Latest gadgets and devices', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=300&fit=crop', 1),
('Fashion', 'Trendy clothing and accessories', 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=300&fit=crop', 1),
('Home & Kitchen', 'Home essentials and appliances', 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=300&h=300&fit=crop', 1),
('Books', 'Books and educational materials', 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=300&fit=crop', 1),
('Sports', 'Sports equipment and gear', 'https://images.unsplash.com/photo-1461896836934-ff606ba7601c?w=300&h=300&fit=crop', 1);

-- Fix product images where broken
UPDATE products SET image_url = 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&h=500&fit=crop', is_active = 1 WHERE name LIKE '%iPhone%';
UPDATE products SET is_active = 1 WHERE image_url IS NULL OR image_url LIKE '/images/%';
