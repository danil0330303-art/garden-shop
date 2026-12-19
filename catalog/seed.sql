-- Independent demo dataset for the unchanged telran-backend Sequelize models.
CREATE TABLE categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, image TEXT NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL,
  price INTEGER NOT NULL, discont_price INTEGER, description TEXT, image TEXT NOT NULL,
  categoryId INTEGER REFERENCES categories(id) ON DELETE SET NULL ON UPDATE CASCADE,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO categories(id, title, image) VALUES
  (1, 'Fertilizer', '/garden/categories/1.jpg'),
  (2, 'Protective products and septic tanks', '/garden/categories/2.jpg'),
  (3, 'Planting material', '/garden/categories/3.jpg'),
  (4, 'Tools and equipment', '/garden/categories/4.jpg'),
  (5, 'Pots and planters', '/garden/categories/5.jpg');

INSERT INTO products(id, title, price, discont_price, description, image, categoryId) VALUES
  (1, 'Secateurs', 240, 199, 'This high quality everyday secateur features a fully hardened and tempered, high-carbon steel blade for lasting sharpness. For comfort, the robust but lightweight alloy handles are covered in a soft grip, in a bright terracotta colour for maximum visibility in the garden. It won’t be easy to leave this pruner behind at the end of the day! Rubber cushion stops prevent jarring over repeated use, reducing hand strain for the user.

This secateur cuts up to 2.5 cm diameter. Carrying RHS endorsement, possibly the highest accolade in gardening, for peace of mind this pruner comes with a ten-year guarantee against manufacturing defects.', '/garden/products/1.jpg', 4),
  (2, 'Collection for berries (plastic)', 35, 26, 'A hand-held berry picker with a green plastic body, an integrated handle and a comb for collecting berries.', '/garden/products/2.jpg', 4),
  (3, 'Gloves (black)', 14, 9, 'Black gardening gloves with blue grip dots on the palms and fingers.', '/garden/products/3.jpg', 4),
  (4, 'Sickle-shaped hacksaw', 155, NULL, 'A curved pruning saw with a long toothed blade and a bright orange handle.', '/garden/products/4.jpg', 4),
  (5, 'Bayonet shovel', 180, NULL, 'A pointed digging shovel with a long shaft and a D-shaped grip.', '/garden/products/5.jpg', 4),
  (6, 'Garden pitchfork', 179, NULL, 'A four-tine garden fork with a long handle for loosening soil and turning compost.', '/garden/products/6.jpg', 4),
  (7, 'Barbell', 12, NULL, 'A ball of garden twine for tying stems to supports and marking rows for planting.', '/garden/products/7.jpg', 4),
  (8, 'Souvenir thermometer', 120, 98, 'A decorative wooden thermometer with a vertical Celsius scale.', '/garden/products/8.jpg', 4),
  (9, 'Decorative forged bridge', 1000, 500, 'A miniature garden bridge with a curved deck and decorative dark railings.', '/garden/products/9.jpg', NULL),
  (10, 'Flower basket', 150, 100, 'A woven basket filled with cream, yellow and pink flowers.', '/garden/products/10.jpg', 5),
  (11, 'Aquarium lock', 200, 150, 'A miniature castle ornament with towers, archways and a stone finish for an aquarium.', '/garden/products/11.jpg', NULL);
