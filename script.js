// Florry E-Commerce - Complete Indian Flowers Database

// All Types of Flowers Available in India
const flowers = [
    // ROSES (गुलाब)
    {
        id: 1,
        name: "Red Roses",
        category: "roses",
        price: 299,
        image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=400",
        description: "Classic red roses symbolizing love and passion. Perfect for romantic occasions and anniversaries."
    },
    {
        id: 2,
        name: "Pink Roses",
        category: "roses",
        price: 329,
        image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=400",
        description: "Soft pink roses expressing grace, gratitude and admiration. Ideal for celebrations."
    },
    {
        id: 3,
        name: "White Roses",
        category: "roses",
        price: 319,
        image: "https://images.unsplash.com/photo-1455659817273-f96807779a7a?w=400",
        description: "Pure white roses signifying innocence, new beginnings and reverence."
    },
    {
        id: 4,
        name: "Yellow Roses",
        category: "roses",
        price: 309,
        image: "https://images.unsplash.com/photo-1561511220-5a389e04e42a?w=400",
        description: "Bright yellow roses representing friendship, joy and caring."
    },
    {
        id: 5,
        name: "Orange Roses",
        category: "roses",
        price: 339,
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400",
        description: "Vibrant orange roses symbolizing enthusiasm, desire and fascination."
    },
    
    // LILIES (लिली)
    {
        id: 6,
        name: "White Lilies",
        category: "lilies",
        price: 399,
        image: "https://images.unsplash.com/photo-1524386416438-98b9b2d4b433?w=400",
        description: "Elegant white lilies representing purity, refined beauty and majesty."
    },
    {
        id: 7,
        name: "Orange Lilies",
        category: "lilies",
        price: 379,
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400",
        description: "Vibrant orange lilies symbolizing confidence, pride and wealth."
    },
    {
        id: 8,
        name: "Stargazer Lilies",
        category: "lilies",
        price: 429,
        image: "https://images.unsplash.com/photo-1521543954211-3cef0eeb7244?w=400",
        description: "Stunning stargazer lilies with bold pink and white petals symbolizing prosperity."
    },
    {
        id: 9,
        name: "Yellow Lilies",
        category: "lilies",
        price: 389,
        image: "https://images.unsplash.com/photo-1516880711640-ef7db81be3e1?w=400",
        description: "Cheerful yellow lilies expressing thankfulness and desire for happiness."
    },
    
    // ORCHIDS (ऑर्किड)
    {
        id: 10,
        name: "Pink Orchids",
        category: "orchids",
        price: 599,
        image: "https://images.unsplash.com/photo-1568781469389-50a1a4d56e44?w=400",
        description: "Exotic pink orchids that add elegance and grace to any space."
    },
    {
        id: 11,
        name: "Purple Orchids",
        category: "orchids",
        price: 649,
        image: "https://images.unsplash.com/photo-1517003409693-42e0c7b45f97?w=400",
        description: "Royal purple orchids representing luxury, admiration and respect."
    },
    {
        id: 12,
        name: "White Orchids",
        category: "orchids",
        price: 629,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400",
        description: "Pure white orchids symbolizing elegance, beauty and reverence."
    },
    {
        id: 13,
        name: "Phalaenopsis Orchids",
        category: "orchids",
        price: 699,
        image: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=400",
        description: "Moth orchids with long-lasting blooms, perfect for home décor."
    },
    
    // TULIPS (ट्यूलिप)
    {
        id: 14,
        name: "Red Tulips",
        category: "tulips",
        price: 369,
        image: "https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?w=400",
        description: "Bold red tulips declaring deep love and passion."
    },
    {
        id: 15,
        name: "Yellow Tulips",
        category: "tulips",
        price: 349,
        image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=400",
        description: "Cheerful yellow tulips bringing sunshine and happiness."
    },
    {
        id: 16,
        name: "Pink Tulips",
        category: "tulips",
        price: 359,
        image: "https://images.unsplash.com/photo-1583845112203-29c1c72e75ca?w=400",
        description: "Lovely pink tulips expressing care, affection and good wishes."
    },
    {
        id: 17,
        name: "White Tulips",
        category: "tulips",
        price: 339,
        image: "https://images.unsplash.com/photo-1584227356108-f9441a98e3eb?w=400",
        description: "Pure white tulips symbolizing forgiveness and worthiness."
    },
    
    // SUNFLOWERS (सूरजमुखी)
    {
        id: 18,
        name: "Classic Sunflowers",
        category: "sunflowers",
        price: 249,
        image: "https://images.unsplash.com/photo-1597848212624-e530be6f160e?w=400",
        description: "Bright sunflowers radiating warmth and positive energy."
    },
    {
        id: 19,
        name: "Giant Sunflowers",
        category: "sunflowers",
        price: 279,
        image: "https://images.unsplash.com/photo-1470509037663-253afd7f0f51?w=400",
        description: "Beautiful giant sunflowers creating a cheerful atmosphere."
    },
    {
        id: 20,
        name: "Mini Sunflowers",
        category: "sunflowers",
        price: 229,
        image: "https://images.unsplash.com/photo-1500500000000-7cc0b3b0b3b0?w=400",
        description: "Adorable mini sunflowers perfect for small spaces and gifts."
    },
    
    // MARIGOLD (गेंदा)
    {
        id: 21,
        name: "Orange Marigolds",
        category: "marigold",
        price: 149,
        image: "https://images.unsplash.com/photo-1602524206684-76b7285c4bb3?w=400",
        description: "Traditional orange marigolds for pujas, festivals and celebrations."
    },
    {
        id: 22,
        name: "Yellow Marigolds",
        category: "marigold",
        price: 139,
        image: "https://images.unsplash.com/photo-1602524160225-6ebfae19e2e1?w=400",
        description: "Bright yellow marigolds symbolizing optimism and prosperity."
    },
    {
        id: 23,
        name: "Mixed Marigolds",
        category: "marigold",
        price: 159,
        image: "https://images.unsplash.com/photo-1602524206793-51af6c656b33?w=400",
        description: "Beautiful mix of orange and yellow marigolds for festivities."
    },
    
    // JASMINE (चमेली/मोगरा)
    {
        id: 24,
        name: "Mogra (Jasmine)",
        category: "jasmine",
        price: 199,
        image: "https://images.unsplash.com/photo-1594766792696-8e3d8c22d88f?w=400",
        description: "Fragrant mogra flowers for gajras, pujas and home decoration."
    },
    {
        id: 25,
        name: "Chameli Flowers",
        category: "jasmine",
        price: 189,
        image: "https://images.unsplash.com/photo-1523694576729-dc99e9c0f9b4?w=400",
        description: "Sweet-smelling chameli flowers perfect for religious ceremonies."
    },
    {
        id: 26,
        name: "Juhi Flowers",
        category: "jasmine",
        price: 179,
        image: "https://images.unsplash.com/photo-1597848212624-e530be6f160e?w=400",
        description: "Delicate juhi flowers with intoxicating fragrance."
    },
    
    // LOTUS (कमल)
    {
        id: 27,
        name: "Pink Lotus",
        category: "lotus",
        price: 499,
        image: "https://images.unsplash.com/photo-1508914158669-4fe5b0f2f54f?w=400",
        description: "Sacred pink lotus, India's national flower, symbolizing purity and enlightenment."
    },
    {
        id: 28,
        name: "White Lotus",
        category: "lotus",
        price: 549,
        image: "https://images.unsplash.com/photo-1535109566194-2d6e0e4d7ada?w=400",
        description: "Divine white lotus representing spiritual perfection and purity."
    },
    
    // CARNATIONS (कार्नेशन)
    {
        id: 29,
        name: "Red Carnations",
        category: "carnations",
        price: 279,
        image: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=400",
        description: "Vibrant red carnations expressing deep love and admiration."
    },
    {
        id: 30,
        name: "Pink Carnations",
        category: "carnations",
        price: 269,
        image: "https://images.unsplash.com/photo-1571296829006-6f84eff42a95?w=400",
        description: "Soft pink carnations symbolizing gratitude and motherly love."
    },
    {
        id: 31,
        name: "White Carnations",
        category: "carnations",
        price: 259,
        image: "https://images.unsplash.com/photo-1563552518-e868b4d82ed2?w=400",
        description: "Pure white carnations representing innocence and pure love."
    },
    
    // GERBERA (गरबेरा)
    {
        id: 32,
        name: "Red Gerberas",
        category: "gerbera",
        price: 289,
        image: "https://images.unsplash.com/photo-1531131813780-fca7a8e57db7?w=400",
        description: "Cheerful red gerberas bringing warmth and happiness."
    },
    {
        id: 33,
        name: "Orange Gerberas",
        category: "gerbera",
        price: 279,
        image: "https://images.unsplash.com/photo-1565011523534-747a8c388e5c?w=400",
        description: "Vibrant orange gerberas radiating joy and enthusiasm."
    },
    {
        id: 34,
        name: "Yellow Gerberas",
        category: "gerbera",
        price: 269,
        image: "https://images.unsplash.com/photo-1547303719-0b37e7b2e19c?w=400",
        description: "Sunny yellow gerberas spreading positivity and cheer."
    },
    {
        id: 35,
        name: "Pink Gerberas",
        category: "gerbera",
        price: 289,
        image: "https://images.unsplash.com/photo-1516562309708-05c2e66adb3c?w=400",
        description: "Beautiful pink gerberas expressing admiration and adoration."
    },
    
    // CHRYSANTHEMUM (गुलदाउदी)
    {
        id: 36,
        name: "White Chrysanthemums",
        category: "chrysanthemum",
        price: 229,
        image: "https://images.unsplash.com/photo-1602524221367-83f21b28daab?w=400",
        description: "Elegant white chrysanthemums symbolizing purity and truth."
    },
    {
        id: 37,
        name: "Yellow Chrysanthemums",
        category: "chrysanthemum",
        price: 219,
        image: "https://images.unsplash.com/photo-1569866168917-e4a25e4b79b8?w=400",
        description: "Bright yellow chrysanthemums representing cheerfulness."
    },
    {
        id: 38,
        name: "Purple Chrysanthemums",
        category: "chrysanthemum",
        price: 239,
        image: "https://images.unsplash.com/photo-1602524222587-a7c7e7f6f0e5?w=400",
        description: "Stunning purple chrysanthemums expressing nobility and elegance."
    },
    
    // DAHLIA (डहलिया)
    {
        id: 39,
        name: "Red Dahlias",
        category: "dahlia",
        price: 349,
        image: "https://images.unsplash.com/photo-1602524138677-e7f60e4b6f05?w=400",
        description: "Bold red dahlias representing inner strength and creativity."
    },
    {
        id: 40,
        name: "Pink Dahlias",
        category: "dahlia",
        price: 339,
        image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=400",
        description: "Graceful pink dahlias symbolizing kindness and grace."
    },
    {
        id: 41,
        name: "Yellow Dahlias",
        category: "dahlia",
        price: 329,
        image: "https://images.unsplash.com/photo-1566228015668-4c45dbc4e2f5?w=400",
        description: "Cheerful yellow dahlias spreading joy and optimism."
    },
    
    // HIBISCUS (गुड़हल)
    {
        id: 42,
        name: "Red Hibiscus",
        category: "hibiscus",
        price: 169,
        image: "https://images.unsplash.com/photo-1596436889106-be35e843f974?w=400",
        description: "Traditional red hibiscus used in pujas and hair decoration."
    },
    {
        id: 43,
        name: "Pink Hibiscus",
        category: "hibiscus",
        price: 159,
        image: "https://images.unsplash.com/photo-1597848214047-b50c4e88aa1f?w=400",
        description: "Beautiful pink hibiscus flowers for worship and decoration."
    },
    {
        id: 44,
        name: "Yellow Hibiscus",
        category: "hibiscus",
        price: 149,
        image: "https://images.unsplash.com/photo-1555937977-d8e98bbf7c1d?w=400",
        description: "Bright yellow hibiscus symbolizing sunshine and happiness."
    },
    
    // BOUGAINVILLEA (बोगेनवेलिया)
    {
        id: 45,
        name: "Magenta Bougainvillea",
        category: "bougainvillea",
        price: 199,
        image: "https://images.unsplash.com/photo-1597848212624-e530be6f160e?w=400",
        description: "Vibrant magenta bougainvillea adding tropical beauty."
    },
    {
        id: 46,
        name: "White Bougainvillea",
        category: "bougainvillea",
        price: 189,
        image: "https://images.unsplash.com/photo-1502945653767-9a53e8c860e8?w=400",
        description: "Elegant white bougainvillea for garden and decoration."
    },
    
    // ANTHURIUM (एंथुरियम)
    {
        id: 47,
        name: "Red Anthurium",
        category: "anthurium",
        price: 449,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400",
        description: "Exotic red anthurium with glossy heart-shaped blooms."
    },
    {
        id: 48,
        name: "Pink Anthurium",
        category: "anthurium",
        price: 439,
        image: "https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=400",
        description: "Stunning pink anthurium symbolizing hospitality."
    },
    
    // GLADIOLUS (ग्लैडियोलस)
    {
        id: 49,
        name: "Red Gladiolus",
        category: "gladiolus",
        price: 319,
        image: "https://images.unsplash.com/photo-1564692819825-4b57c8b6ae0a?w=400",
        description: "Tall red gladiolus representing strength of character."
    },
    {
        id: 50,
        name: "Pink Gladiolus",
        category: "gladiolus",
        price: 309,
        image: "https://images.unsplash.com/photo-1590527440326-23f23d00dc65?w=400",
        description: "Graceful pink gladiolus symbolizing infatuation."
    },
    {
        id: 51,
        name: "White Gladiolus",
        category: "gladiolus",
        price: 299,
        image: "https://images.unsplash.com/photo-1542296332-2e4473faf563?w=400",
        description: "Pure white gladiolus representing innocence and purity."
    },
    
    // PEONY (पियोनी)
    {
        id: 52,
        name: "Pink Peonies",
        category: "peony",
        price: 599,
        image: "https://images.unsplash.com/photo-1528885961095-2fa463c5c5c8?w=400",
        description: "Lush pink peonies symbolizing romance and prosperity."
    },
    {
        id: 53,
        name: "White Peonies",
        category: "peony",
        price: 629,
        image: "https://images.unsplash.com/photo-1592566976691-58a5e7dc2ce0?w=400",
        description: "Elegant white peonies representing bashfulness and compassion."
    },
    
    // ASTER (एस्टर)
    {
        id: 54,
        name: "Purple Asters",
        category: "aster",
        price: 249,
        image: "https://images.unsplash.com/photo-1569866168917-e4a25e4b79b8?w=400",
        description: "Beautiful purple asters symbolizing wisdom and devotion."
    },
    {
        id: 55,
        name: "Pink Asters",
        category: "aster",
        price: 239,
        image: "https://images.unsplash.com/photo-1566228015668-4c45dbc4e2f5?w=400",
        description: "Lovely pink asters expressing sensitivity and love."
    },
    
    // TUBEROSE (रजनीगंधा)
    {
        id: 56,
        name: "Tuberose (Rajnigandha)",
        category: "tuberose",
        price: 219,
        image: "https://images.unsplash.com/photo-1523694576729-dc99e9c0f9b4?w=400",
        description: "Fragrant tuberose flowers perfect for gajras and garlands."
    },
    
    // FRANGIPANI (चम्पा)
    {
        id: 57,
        name: "White Frangipani",
        category: "frangipani",
        price: 209,
        image: "https://images.unsplash.com/photo-1594766792696-8e3d8c22d88f?w=400",
        description: "Sacred white frangipani (champa) used in temple offerings."
    },
    {
        id: 58,
        name: "Pink Frangipani",
        category: "frangipani",
        price: 219,
        image: "https://images.unsplash.com/photo-1516562309708-05c2e66adb3c?w=400",
        description: "Beautiful pink frangipani with sweet fragrance."
    },
    
    // ZINNIA (जिनिया)
    {
        id: 59,
        name: "Mixed Zinnias",
        category: "zinnia",
        price: 189,
        image: "https://images.unsplash.com/photo-1597848212624-e530be6f160e?w=400",
        description: "Colorful zinnias symbolizing endurance and friendship."
    },
    
    // CALENDULA (गेंदू)
    {
        id: 60,
        name: "Orange Calendula",
        category: "calendula",
        price: 139,
        image: "https://images.unsplash.com/photo-1602524206684-76b7285c4bb3?w=400",
        description: "Medicinal calendula flowers used in Ayurveda and decoration."
    }
];

// Cart Management
let cart = JSON.parse(localStorage.getItem('florryCart')) || [];

// Toggle Sidebar Menu
function toggleMenu() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Update Cart Count
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Load Products
function loadProducts(category = 'all') {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    
    const filteredFlowers = category === 'all' 
        ? flowers 
        : flowers.filter(f => f.category === category);
    
    grid.innerHTML = filteredFlowers.map(flower => `
        <div class="product-card">
            <img src="${flower.image}" alt="${flower.name}" class="product-image" onerror="this.src='https://via.placeholder.com/400x250?text=${flower.name}'">
            <div class="product-info">
                <h3 class="product-name">${flower.name}</h3>
                <p class="product-description">${flower.description}</p>
                <div class="product-footer">
                    <span class="product-price">₹${flower.price}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${flower.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter Flowers
function filterFlowers(category) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    loadProducts(category);
}

// Add to Cart
function addToCart(flowerId) {
    const flower = flowers.find(f => f.id === flowerId);
    const existingItem = cart.find(item => item.id === flowerId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...flower,
            quantity: 1
        });
    }
    
    localStorage.setItem('florryCart', JSON.stringify(cart));
    updateCartCount();
    
    alert(`${flower.name} added to cart!`);
}

// Search Functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const grid = document.getElementById('products-grid');
            
            const filtered = flowers.filter(flower => 
                flower.name.toLowerCase().includes(searchTerm) ||
                flower.description.toLowerCase().includes(searchTerm) ||
                flower.category.toLowerCase().includes(searchTerm)
            );
            
            if (filtered.length > 0) {
                grid.innerHTML = filtered.map(flower => `
                    <div class="product-card">
                        <img src="${flower.image}" alt="${flower.name}" class="product-image" onerror="this.src='https://via.placeholder.com/400x250?text=${flower.name}'">
                        <div class="product-info">
                            <h3 class="product-name">${flower.name}</h3>
                            <p class="product-description">${flower.description}</p>
                            <div class="product-footer">
                                <span class="product-price">₹${flower.price}</span>
                                <button class="add-to-cart-btn" onclick="addToCart(${flower.id})">
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('');
            } else {
                grid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 40px; font-size: 1.2em;">No flowers found. Try a different search!</p>';
            }
        });
    }
    
    loadProducts();
    updateCartCount();
});