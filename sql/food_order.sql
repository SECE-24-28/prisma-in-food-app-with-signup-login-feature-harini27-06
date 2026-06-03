-- -- Restaurants
-- INSERT INTO restaurants
-- (restaurant_name, location, opening_hrs, closing_hrs)
-- VALUES
-- -- ('Food Palace', 'Salem', '09:00 AM', '10:00 PM');

-- -- -- Menu Items
-- -- INSERT INTO menu_items
-- -- (item_name, price, restaurant_id)
-- -- VALUES
-- -- ('Chicken Biryani', '180', 1),
-- -- ('Veg Fried Rice', '120', 1),
-- -- ('Paneer Butter Masala', '220', 1),
-- -- ('Mutton Biryani', '250', 1);

-- ALTER TABLE menu_items
-- ADD COLUMN description TEXT;

-- ALTER TABLE menu_items
-- ADD COLUMN category VARCHAR(20);

-- UPDATE menu_items
-- SET description='Spicy chicken biryani',
--     category='NonVeg'
-- WHERE item_name='Chicken Biryani';

-- UPDATE menu_items
-- SET description='Vegetable fried rice',
--     category='Veg'
-- WHERE item_name='Veg Fried Rice';

-- UPDATE menu_items
-- SET description='Paneer gravy with butter',
--     category='Veg'
-- WHERE item_name='Paneer Butter Masala';

-- UPDATE menu_items
-- SET description='Traditional mutton biryani',
--     category='NonVeg'
-- WHERE item_name='Mutton Biryani';

-- ALTER TABLE menu_items
-- ADD COLUMN image_url TEXT;

-- UPDATE menu_items
-- SET image_url='https://www.shutterstock.com/image-photo/chicken-biryani-rice-dish-indian-600nw-2682135575.jpg'
-- WHERE item_name='Chicken Biryani';

-- UPDATE menu_items
-- SET image_url='https://www.kuchpakrahahai.in/wp-content/uploads/2026/03/fried-rice.jpg'
-- WHERE item_name='Veg Fried Rice';

-- UPDATE menu_items
-- SET image_url='https://celloindia.co.in/cdn/shop/articles/09e4acfe3778136b196f0202b45f49d5_60e19218-7883-44c2-987f-76a01e6f3606_394x.jpg?v=1739959151'
-- WHERE item_name='Paneer Butter Masala';

-- UPDATE menu_items
-- SET image_url='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX2je5LfOL95ae7RZMciDc96fQlaP5zJi5oQ&s'
-- WHERE item_name='Mutton Biryani';

-- INSERT INTO customers
-- (customer_name, phone, address)
-- VALUES
-- ('Harini', '9876543210', 'Salem');

-- INSERT INTO delivery_partners
-- (partner_name, phone, vehicle)
-- VALUES
-- ('Kumar', '9876543211', 'Bike');

-- CREATE TABLE users (
--     user_id SERIAL PRIMARY KEY,
--     username VARCHAR(50) NOT NULL UNIQUE,
--     email VARCHAR(255) NOT NULL UNIQUE,
--     password VARCHAR(255) NOT NULL
-- );

-- select * from users;