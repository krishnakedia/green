<?php
$servername = "localhost";
$username = "root";
$password = "";

$conn = new mysqli($servername, $username, $password);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$sql = "CREATE DATABASE IF NOT EXISTS canyongreens";
if ($conn->query($sql) === TRUE) {
    echo "Database created successfully\n";
}

$conn->select_db("canyongreens");

$categories_sql = "CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    image VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($categories_sql) === TRUE) {
    echo "Categories table created\n";
}

$products_sql = "CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    short_description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    sale_price DECIMAL(10, 2),
    sku VARCHAR(100),
    category_id INT,
    image VARCHAR(500),
    images JSON,
    stock INT DEFAULT 100,
    weight VARCHAR(50),
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
)";

if ($conn->query($products_sql) === TRUE) {
    echo "Products table created\n";
}

$testimonials_sql = "CREATE TABLE IF NOT EXISTS testimonials (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    role VARCHAR(255),
    content TEXT NOT NULL,
    image VARCHAR(500),
    rating INT DEFAULT 5,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($testimonials_sql) === TRUE) {
    echo "Testimonials table created\n";
}

$blogs_sql = "CREATE TABLE IF NOT EXISTS blogs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    slug VARCHAR(500) NOT NULL UNIQUE,
    content TEXT,
    excerpt TEXT,
    image VARCHAR(500),
    author VARCHAR(255),
    tags JSON,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($blogs_sql) === TRUE) {
    echo "Blogs table created\n";
}

$features_sql = "CREATE TABLE IF NOT EXISTS features (
    id INT AUTO_INCREMENT PRIMARY KEY,
    icon VARCHAR(100),
    title VARCHAR(255) NOT NULL,
    description TEXT,
    display_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE
)";

if ($conn->query($features_sql) === TRUE) {
    echo "Features table created\n";
}

$settings_sql = "CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    key_name VARCHAR(255) NOT NULL UNIQUE,
    value TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)";

if ($conn->query($settings_sql) === TRUE) {
    echo "Settings table created\n";
}

$contact_sql = "CREATE TABLE IF NOT EXISTS contact_submissions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)";

if ($conn->query($contact_sql) === TRUE) {
    echo "Contact submissions table created\n";
}

echo "\n--- Seeding Data ---\n";

// Seed Categories
$categories = [
    ['name' => 'Spices', 'slug' => 'spices', 'description' => 'Premium whole spices from India', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/04/plate-spices.jpg'],
    ['name' => 'Millets', 'slug' => 'millets', 'description' => 'Natural and organic millets', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Foxtail-Millet-500-Gm-F.jpg'],
    ['name' => 'Natural Sweeteners', 'slug' => 'natural-sweeteners', 'description' => 'Pure and natural sweeteners', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Jaggery-Powder-500-Gm-F.jpg'],
    ['name' => 'Herbs', 'slug' => 'herbs', 'description' => 'Aromatic herbs and leaves', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Kasuri-Methi-50-Gm-F.jpg'],
];

foreach ($categories as $cat) {
    $stmt = $conn->prepare("INSERT IGNORE INTO categories (name, slug, description, image) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("ssss", $cat['name'], $cat['slug'], $cat['description'], $cat['image']);
    $stmt->execute();
}
echo "Categories seeded\n";

// Seed Products
$products = [
    ['name' => 'Kasuri Methi 50g', 'slug' => 'kasuri-methi-50g', 'description' => 'Kasuri Methi is a prized culinary herb known for its distinctive aroma and slightly bitter, earthy flavor. Carefully harvested and sun-dried to preserve its natural and pure essence, these dried fenugreek leaves bring a unique depth to a wide variety of dishes.', 'short_desc' => 'Aromatic dried fenugreek leaves for authentic Indian flavor', 'price' => 30.00, 'sale_price' => 28.50, 'sku' => '292658', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Kasuri-Methi-50-Gm-F.jpg', 'weight' => '50g', 'is_featured' => true],
    ['name' => 'Ajwain', 'slug' => 'ajwain', 'description' => 'Ajwain, also known as carom seeds, is a small yet potent spice renowned for its distinctive flavor and natural health benefits. Native to the Indian subcontinent, these seeds are a staple in many kitchens, valued for their digestive and medicinal properties.', 'short_desc' => 'Carom seeds for digestion and authentic taste', 'price' => 30.00, 'sale_price' => 28.50, 'sku' => '292657', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/04/Ajwain.jpg', 'weight' => '50g', 'is_featured' => true],
    ['name' => 'Barnyard Millet', 'slug' => 'barnyard-millet', 'description' => 'Discover the goodness of Barnyard Millet, a natural and pure, nutrient-rich grain perfect for those seeking a healthy and versatile addition to their diet. Packed with essential nutrients like iron, calcium, and magnesium.', 'short_desc' => 'Nutrient-rich ancient grain for healthy living', 'price' => 99.00, 'sale_price' => 94.05, 'sku' => '292655', 'category_id' => 2, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/04/Barnyad-Millet.jpg', 'weight' => '500g', 'is_featured' => true],
    ['name' => 'Bay Leaves', 'slug' => 'bay-leaves', 'description' => 'Bay leaves, sourced from the evergreen Laurus nobilis tree, are cherished for their natural and pure aroma that enhances a wide variety of dishes. Typically used in their dried form, bay leaves infuse subtle depth and complexity into cooking.', 'short_desc' => 'Aromatic leaves for depth in cooking', 'price' => 27.00, 'sale_price' => 25.65, 'sku' => '292654', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/04/Bay-Leaves.jpg', 'weight' => '50g', 'is_featured' => false],
    ['name' => 'Black Pepper (Kali Mirch) 50Gm', 'slug' => 'black-pepper-kali-mirch-50gm', 'description' => 'Enhance your dishes with the bold and aromatic flavor of Black Pepper, sourced directly from the heart of India\'s spice-growing regions. Known as the "King of Whole Spices", Black Pepper is a timeless kitchen essential.', 'short_desc' => 'The King of Spices for bold flavor', 'price' => 90.00, 'sale_price' => 85.50, 'sku' => '292653', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/04/Black-Pepper-Kali-Mirch-50Gm.jpg', 'weight' => '50g', 'is_featured' => true],
    ['name' => 'Brown Sugar 500 Gm', 'slug' => 'brown-sugar-500-gm', 'description' => 'Discover the rich, caramel-like flavor of Canyon Greens Brown Sugar, a versatile natural and pure sweetener crafted from high-quality sugarcane. Retains natural molasses for depth of flavor.', 'short_desc' => 'Natural caramel sweetener for recipes', 'price' => 85.00, 'sale_price' => 80.75, 'sku' => '292652', 'category_id' => 3, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/04/Brown-Sugar-500-Gm.jpg', 'weight' => '500g', 'is_featured' => false],
    ['name' => 'Clove (Laung) 50 Gm', 'slug' => 'clove-laung-50-gm', 'description' => 'Clove, known as Laung in India, is a highly aromatic spice valued for its warm, sweet, and slightly pungent flavor. Sourced naturally and purely from trusted farms, Canyon Greens Clove adds depth to both sweet and savory dishes.', 'short_desc' => 'Warm, aromatic spice for rich flavor', 'price' => 99.00, 'sale_price' => 94.05, 'sku' => '292651', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/04/Clove-Laung-50-Gm.jpg', 'weight' => '50g', 'is_featured' => true],
    ['name' => 'Coriander Whole (Dhaniya) 50 Gm', 'slug' => 'coriander-whole-dhaniya-50-gm', 'description' => 'Coriander seeds, known as Dhaniya in India, are a staple spice cherished for their warm, citrusy, and slightly nutty flavor. At Canyon Greens, we bring you natural and pure coriander seeds.', 'short_desc' => 'Warm, citrusy seeds for authentic taste', 'price' => 20.00, 'sale_price' => 19.00, 'sku' => '292650', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/04/Coriander-Whole-Dhaniya-50-Gm.jpg', 'weight' => '50g', 'is_featured' => false],
    ['name' => 'Cumin Whole (Jeera) 50 Gm', 'slug' => 'cumin-whole-jeera-50-gm', 'description' => 'Cumin, popularly known as Jeera, is one of the most essential spices in Indian cooking, loved for its earthy, warm, and slightly nutty flavor. At Canyon Greens, we bring you natural and pure cumin seeds.', 'short_desc' => 'Essential Indian spice for curries and more', 'price' => 36.00, 'sale_price' => 34.20, 'sku' => '292649', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/CUMIN-WHOLE.jpg', 'weight' => '50g', 'is_featured' => true],
    ['name' => 'Fennel (Saunf) 50 Gm', 'slug' => 'fennel-saunf-50-gm', 'description' => 'Fennel seeds, known as Saunf, are a fragrant spice cherished for their sweet, refreshing flavor and aromatic essence. Canyon Greens brings you naturally sourced fennel seeds.', 'short_desc' => 'Sweet, refreshing seeds for cooking and chai', 'price' => 30.00, 'sale_price' => 28.50, 'sku' => '292648', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/FENNEL.jpg', 'weight' => '50g', 'is_featured' => false],
    ['name' => 'Fenugreek (Methi Seeds) 50 Gm', 'slug' => 'fenugreek-methi-seeds-50-gm', 'description' => 'Fenugreek seeds, popularly known as Methi Dana, are a powerhouse of flavor and health benefits. With their slightly bitter, nutty taste, these golden seeds are widely used in Indian kitchens.', 'short_desc' => 'Golden seeds for health and flavor', 'price' => 15.00, 'sale_price' => 14.25, 'sku' => '292647', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/FENUGREEK.jpg', 'weight' => '50g', 'is_featured' => false],
    ['name' => 'Flaxseed (Alsi) 50 Gm', 'slug' => 'flaxseed-alsi-50-gm', 'description' => 'Flaxseeds, also known as Alsi, are tiny seeds loaded with big health benefits. Known as a superfood, they are rich in Omega-3 fatty acids, fiber, and antioxidants.', 'short_desc' => 'Omega-3 rich superfood seeds', 'price' => 20.00, 'sale_price' => 19.00, 'sku' => '292646', 'category_id' => 2, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/FLAXSEED.jpg', 'weight' => '50g', 'is_featured' => false],
    ['name' => 'Foxtail Millet 500 Gm', 'slug' => 'foxtail-millet-500-gm', 'description' => 'Foxtail Millet is one of the oldest cultivated grains, valued for its rich nutrition and easy digestibility. Naturally gluten-free and packed with fiber, vitamins, and minerals.', 'short_desc' => 'Ancient grain for healthy eating', 'price' => 85.00, 'sale_price' => 80.75, 'sku' => '292645', 'category_id' => 2, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Foxtail-Millet-500-Gm-F.jpg', 'weight' => '500g', 'is_featured' => true],
    ['name' => 'Green Cardamom (Choti Elaichi) 25 Gm', 'slug' => 'green-cardamom-choti-elaichi-25-gm', 'description' => 'Known as the "Queen of Spices", Green Cardamom is one of the most treasured spices in Indian kitchens. With its rich aroma and sweet, refreshing flavor.', 'short_desc' => 'Queen of Spices for aromatic dishes', 'price' => 160.00, 'sale_price' => 152.00, 'sku' => '292644', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/GREEN-CARDAMOM.jpg', 'weight' => '25g', 'is_featured' => true],
    ['name' => 'Himalayan Pink Rock Salt 1 Kg', 'slug' => 'himalayan-pink-rock-salt-1-kg', 'description' => 'Bring home the natural purity of the Himalayas with Canyon Greens Himalayan Pink Rock Salt. Mined from ancient salt deposits, this unrefined and mineral-rich salt is a healthier alternative.', 'short_desc' => 'Pure mineral salt from the Himalayas', 'price' => 95.00, 'sale_price' => 90.25, 'sku' => '292643', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Himalayan-Pink-Rock-Salt-1-Kg-F.jpg', 'weight' => '1kg', 'is_featured' => false],
    ['name' => 'Jaggery Powder 500 Gm', 'slug' => 'jaggery-powder-500-gm', 'description' => 'Elevate your culinary creations with Canyon Greens Jaggery Powder, a wholesome, unrefined sweetener crafted from the finest sugarcane. 100% natural and pure.', 'short_desc' => 'Natural unrefined sweetener from sugarcane', 'price' => 85.00, 'sale_price' => 80.75, 'sku' => '292642', 'category_id' => 3, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Jaggery-Powder-500-Gm-F.jpg', 'weight' => '500g', 'is_featured' => true],
    ['name' => 'Himalayan Pink Rock Salt 100 Gm', 'slug' => 'himalayan-pink-rock-salt-100-gm', 'description' => 'Experience the purity of nature with Canyon Greens Himalayan Pink Rock Salt. Sourced from the ancient Himalayan mountains, this mineral-rich salt is unrefined and naturally pink.', 'short_desc' => 'Pure Himalayan salt for healthy cooking', 'price' => 15.00, 'sale_price' => 14.25, 'sku' => '292641', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/HIMALAYAN-PINK-ROCK-SALT.jpg', 'weight' => '100g', 'is_featured' => false],
    ['name' => 'Jaggery Whole 500 Gm', 'slug' => 'jaggery-whole-500-gm', 'description' => 'Rediscover the authentic taste of natural sweetness with our Whole Jaggery, crafted using time-honored methods from pure sugarcane juice.', 'short_desc' => 'Traditional whole jaggery for authentic sweetness', 'price' => 85.00, 'sale_price' => 80.75, 'sku' => '292640', 'category_id' => 3, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Jaggery-Whole500-F.jpg', 'weight' => '500g', 'is_featured' => false],
    ['name' => 'Kala Jeera (Kalonji) 50 Gm', 'slug' => 'kala-jeera-kalonji-50-gm', 'description' => 'Bring home the rich flavor and wellness of Canyon Greens Kala Jeera (Kalonji). Known as Nigella Seeds, this ancient spice is treasured for its distinctive taste and powerful health benefits.', 'short_desc' => 'Ancient spice for distinctive flavor', 'price' => 30.00, 'sale_price' => 28.50, 'sku' => '292639', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/KALA-JEERA.jpg', 'weight' => '50g', 'is_featured' => false],
    ['name' => 'Kodo Millet 500 Gm', 'slug' => 'kodo-millet-500-gm', 'description' => 'Discover the natural goodness of Canyon Greens Kodo Millet, a wholesome ancient grain packed with nutrition and earthy flavor.', 'short_desc' => 'Ancient grain for wholesome nutrition', 'price' => 90.00, 'sale_price' => 85.50, 'sku' => '292638', 'category_id' => 2, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Kodo-Millet-500-Gm-F.jpg', 'weight' => '500g', 'is_featured' => false],
    ['name' => 'Little Millet 500Gm', 'slug' => 'little-millet-500gm', 'description' => 'Bring home the wholesome nutrition of Canyon Greens Little Millet, a light, gluten-free grain that has been a part of traditional Indian diets for centuries.', 'short_desc' => 'Light, gluten-free ancient grain', 'price' => 99.00, 'sale_price' => 94.05, 'sku' => '292637', 'category_id' => 2, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Little-Millet-500-Gm-F.jpg', 'weight' => '500g', 'is_featured' => true],
    ['name' => 'Mustard Black (Rai) 50 Gm', 'slug' => 'mustard-black-rai-50-gm', 'description' => 'Enhance the flavor of your dishes with the bold and earthy taste of Canyon Greens Mustard Black (Rai). A staple in Indian kitchens for tempering.', 'short_desc' => 'Bold, earthy spice for tempering', 'price' => 18.00, 'sale_price' => 17.10, 'sku' => '292636', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/MUSTARD-BLACK.jpg', 'weight' => '50g', 'is_featured' => false],
    ['name' => 'Poppy Seeds (Khaskhas) 50 Gm', 'slug' => 'poppy-seeds-khaskhas-50-gm', 'description' => 'Bring a nutty richness and delightful crunch to your dishes with Canyon Greens Poppy Seeds (Khaskhas). These tiny white seeds are a prized ingredient.', 'short_desc' => 'Nutty seeds for richness and crunch', 'price' => 170.00, 'sale_price' => 124.10, 'sku' => '292635', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/POPPY-SEEDS.jpg', 'weight' => '50g', 'is_featured' => false],
    ['name' => 'Red Chilli Whole 50 Gm', 'slug' => 'red-chilli-whole-50-gm', 'description' => 'Add bold heat and vibrant color to your recipes with Canyon Greens Red Chilli Whole. Handpicked from the finest farms, these sun-dried red chillies.', 'short_desc' => 'Bold, fiery chillies for authentic heat', 'price' => 35.00, 'sale_price' => 33.25, 'sku' => '292634', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Red-Chilli-Whole-50-Gm-F.jpg', 'weight' => '50g', 'is_featured' => true],
    ['name' => 'Sabudana 500g', 'slug' => 'sabudana-500g', 'description' => 'Bring home the purity of tradition with Canyon Greens Sabudana (Tapioca Pearls). Made from the starch of tapioca roots, these white pearls are widely used in fasting recipes.', 'short_desc' => 'Tapioca pearls for fasting recipes', 'price' => 85.00, 'sale_price' => 62.05, 'sku' => '292633', 'category_id' => 2, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Sabudana-500-Gm-F.jpg', 'weight' => '500g', 'is_featured' => true],
    ['name' => 'White Sesame Seeds (Safed Til) 50 Gm', 'slug' => 'white-sesame-seeds-safed-til-50-gm', 'description' => 'Canyon Greens brings you premium-quality White Sesame Seeds that are as pure as they are powerful. Rich in protein, healthy fats, calcium, and antioxidants.', 'short_desc' => 'Powerhouse of nutrition and flavor', 'price' => 25.00, 'sale_price' => 23.75, 'sku' => '292618', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/WHITE-SESAME.jpg', 'weight' => '50g', 'is_featured' => false],
    ['name' => 'Hing', 'slug' => 'hing', 'description' => 'Bring authentic aroma and unmatched flavor to your dishes with Canyon Greens Hing. Known as Asafoetida, this spice has been a staple in Indian kitchens for centuries.', 'short_desc' => 'Essential spice for authentic Indian cooking', 'price' => 149.00, 'sale_price' => 141.55, 'sku' => '292617', 'category_id' => 1, 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/Hing-40-Gm.jpg', 'weight' => '40g', 'is_featured' => true],
];

foreach ($products as $prod) {
    $stmt = $conn->prepare("INSERT IGNORE INTO products (name, slug, description, short_description, price, sale_price, sku, category_id, image, weight, is_featured) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("ssssdsssssi", $prod['name'], $prod['slug'], $prod['description'], $prod['short_desc'], $prod['price'], $prod['sale_price'], $prod['sku'], $prod['category_id'], $prod['image'], $prod['weight'], $prod['is_featured']);
    $stmt->execute();
}
echo "Products seeded\n";

// Seed Testimonials
$testimonials = [
    ['name' => 'Arunima Sen', 'role' => 'Home Chef', 'content' => 'Canyon Greens Hing has completely changed the flavor profile of my curries and dals. It\'s strong yet smooth, and the authenticity it brings to home-cooked meals is just amazing!', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/testimonial1-300x271.png', 'rating' => 5],
    ['name' => 'Meena Joshi', 'role' => 'Food Blogger', 'content' => 'I switched to Canyon Greens after a friend recommended their Hing – and I\'m so glad I did! The freshness and fragrance are unmatched. Now my kitchen feels complete!', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/steptodown.com782925-300x200.jpg', 'rating' => 5],
    ['name' => 'Karan Malhotra', 'role' => 'Restaurant Owner', 'content' => 'Canyon Greens spices bring out authentic taste in every dish. I love their coriander seeds and cloves – so fresh and full of aroma. It\'s become my trusted brand for all my cooking needs.', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/steptodown.com283290-300x200.jpg', 'rating' => 5],
    ['name' => 'Suresh Nambiar', 'role' => 'Retailer', 'content' => 'I regularly buy whole spices from Canyon Greens, especially their black pepper and cardamom. The quality is exceptional – fresh, aromatic, and full of flavor.', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/steptodown.com996338-300x200.jpg', 'rating' => 5],
    ['name' => 'Poonam Desai', 'role' => 'Health Enthusiast', 'content' => 'Canyon Greens has become my go-to for all whole spices. Their Hing in particular is of premium quality – strong, aromatic, and long-lasting. It brings real magic to my daily meals!', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/steptodown.com738124-300x200.jpg', 'rating' => 5],
    ['name' => 'Vikram Kapoor', 'role' => 'Professional Chef', 'content' => 'As someone who loves to cook, the quality of spices matters a lot to me. Canyon Greens\' Hing is simply fantastic. You can tell it\'s pure the moment you open the jar.', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/05/steptodown.com574357-300x259.jpg', 'rating' => 5],
];

foreach ($testimonials as $test) {
    $stmt = $conn->prepare("INSERT IGNORE INTO testimonials (name, role, content, image, rating) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("ssssi", $test['name'], $test['role'], $test['content'], $test['image'], $test['rating']);
    $stmt->execute();
}
echo "Testimonials seeded\n";

// Seed Features
$features = [
    ['icon' => 'leaf', 'title' => 'Pure Goodness', 'description' => 'Carefully sourced spices, free from additives or preservatives.', 'order' => 1],
    ['icon' => 'sprout', 'title' => 'Naturally Grown', 'description' => 'Harvested from trusted farms using traditional methods.', 'order' => 2],
    ['icon' => 'flame', 'title' => 'Bold Aroma', 'description' => 'Rich, authentic fragrance that elevates every dish.', 'order' => 3],
    ['icon' => 'heart', 'title' => 'Wholesome Quality', 'description' => 'Handpicked and cleaned for uncompromised purity.', 'order' => 4],
    ['icon' => 'package', 'title' => 'Packed Fresh', 'description' => 'Sealed at source to lock in flavor and freshness.', 'order' => 5],
    ['icon' => 'star', 'title' => 'Taste of Tradition', 'description' => 'Spices that carry the essence of real, home-style cooking.', 'order' => 6],
];

foreach ($features as $feat) {
    $stmt = $conn->prepare("INSERT IGNORE INTO features (icon, title, description, display_order) VALUES (?, ?, ?, ?)");
    $stmt->bind_param("sssi", $feat['icon'], $feat['title'], $feat['description'], $feat['order']);
    $stmt->execute();
}
echo "Features seeded\n";

// Seed Blogs
$blogs = [
    ['title' => 'Why Canyon Greens Sabudana Is the Breakfast Upgrade You Deserve', 'slug' => 'why-canyon-greens-sabudana-is-the-breakfast-upgrade-you-deserve', 'content' => 'When it comes to setting the tone for your day, what you eat for breakfast matters. Canyon Greens Sabudana offers a clean, powerful start with ready-in-minutes preparation, lasting fullness, healthy ingredients, and classic taste with modern convenience.', 'excerpt' => 'Discover why Sabudana is the perfect breakfast upgrade for your busy mornings.', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/09/554613824_17865565728464028_8419461810112789548_n.jpg', 'author' => 'Canyon Greens Team', 'tags' => '["breakfast","sabudana","health"]'],
    ['title' => 'Sweeten Your Dishes Naturally: Why Jaggery Powder Deserves a Spot in Your Kitchen', 'slug' => 'sweeten-your-dishes-naturally-why-jaggery-powder-deserves-a-spot-in-your-kitchen', 'content' => 'Jaggery powder is more than just a natural sweetener — it\'s a cornerstone of traditional cooking. Canyon Greens brings you pure jaggery powder that adds authentic sweetness and rich flavor to your dishes.', 'excerpt' => 'Learn about the benefits of using natural jaggery powder in your cooking.', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/09/549526748_17864245710464028_8870139734954366347_n-1024x1024.jpg', 'author' => 'Canyon Greens Team', 'tags' => '["jaggery","natural sweetener","health"]'],
    ['title' => 'Brown Sugar: The Sweet Secret Behind Authentic Indian Flavors', 'slug' => 'brown-sugar-the-sweet-secret-behind-authentic-indian-flavors', 'content' => 'When we think of Indian cuisine, the spotlight often falls on bold spices. But brown sugar is the unsung hero that balances flavors and adds depth to our favorite dishes.', 'excerpt' => 'Discover how brown sugar enhances authentic Indian cooking.', 'image' => 'https://canyongreens.in/wp-content/uploads/2025/09/549184203_17864249808464028_7762529112678611458_n-1024x1024.jpg', 'author' => 'Canyon Greens Team', 'tags' => '["brown sugar","sweetener","indian cuisine"]'],
];

foreach ($blogs as $blog) {
    $stmt = $conn->prepare("INSERT IGNORE INTO blogs (title, slug, content, excerpt, image, author, tags) VALUES (?, ?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("sssssss", $blog['title'], $blog['slug'], $blog['content'], $blog['excerpt'], $blog['image'], $blog['author'], $blog['tags']);
    $stmt->execute();
}
echo "Blogs seeded\n";

// Seed Settings
$settings = [
    ['key_name' => 'site_name', 'value' => 'Canyon Greens'],
    ['key_name' => 'tagline', 'value' => 'Premium Whole Spices & Grains from India'],
    ['key_name' => 'phone', 'value' => '+91-8420130273'],
    ['key_name' => 'email', 'value' => 'feedback@canyongreens.in'],
    ['key_name' => 'address', 'value' => 'RD ORGANIC CIBO PVT LTD, Monikhola, Narayanpur, Gopalpur, SRCM Rd, Rajarhat, Kolkata, West Bengal 700136'],
    ['key_name' => 'gst', 'value' => '19AAMCR0470N1ZT'],
    ['key_name' => 'facebook', 'value' => 'https://www.facebook.com/profile.php?id=61576914798007'],
    ['key_name' => 'instagram', 'value' => 'https://www.instagram.com/canyon.greens/'],
];

foreach ($settings as $setting) {
    $stmt = $conn->prepare("INSERT IGNORE INTO settings (key_name, value) VALUES (?, ?)");
    $stmt->bind_param("ss", $setting['key_name'], $setting['value']);
    $stmt->execute();
}
echo "Settings seeded\n";

$conn->close();
echo "\n--- Database setup complete! ---\n";
?>
