const products = [
  // 🍎 Fruits
  {
    id: "fruit-001",
    name: "Royal Gala Apples",
    category: "Fruits",
    price: 3.49,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop",
    description: "Crisp and sweet Royal Gala apples, perfect for snacking or baking.",
    inStock: true,
    discount: 0
  },
  {
    id: "fruit-002",
    name: "Organic Bananas",
    category: "Fruits",
    price: 1.99,
    unit: "bunch",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&h=300&fit=crop",
    description: "Fresh organic bananas, naturally ripened for the best taste.",
    inStock: true,
    discount: 10
  },
  {
    id: "fruit-003",
    name: "Strawberries",
    category: "Fruits",
    price: 4.99,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=300&fit=crop",
    description: "Sweet and juicy strawberries, hand-picked from local farms.",
    inStock: true,
    discount: 0
  },
  {
    id: "fruit-004",
    name: "Fresh Oranges",
    category: "Fruits",
    price: 2.99,
    unit: "kg",
    image: "https://images.unsplash.com/photo-1547514701-42782101795e?w=400&h=300&fit=crop",
    description: "Juicy Valencia oranges bursting with natural citrus flavor.",
    inStock: true,
    discount: 15
  },

  // 🥦 Vegetables
  {
    id: "veg-001",
    name: "Fresh Broccoli",
    category: "Vegetables",
    price: 2.49,
    unit: "piece",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400&h=300&fit=crop",
    description: "Farm-fresh broccoli crowns, rich in vitamins and fiber.",
    inStock: true,
    discount: 0
  },
  {
    id: "veg-002",
    name: "Organic Spinach",
    category: "Vegetables",
    price: 3.29,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=300&fit=crop",
    description: "Tender organic baby spinach leaves, washed and ready to eat.",
    inStock: true,
    discount: 0
  },
  {
    id: "veg-003",
    name: "Cherry Tomatoes",
    category: "Vegetables",
    price: 3.99,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1546470427-0d4db154ceb8?w=400&h=300&fit=crop",
    description: "Sweet cherry tomatoes on the vine, great for salads and snacking.",
    inStock: true,
    discount: 5
  },
  {
    id: "veg-004",
    name: "Bell Peppers Mix",
    category: "Vegetables",
    price: 4.49,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&h=300&fit=crop",
    description: "Colorful mix of red, yellow, and green bell peppers.",
    inStock: true,
    discount: 0
  },

  // 🧀 Dairy
  {
    id: "dairy-001",
    name: "Whole Milk",
    category: "Dairy",
    price: 2.79,
    unit: "liter",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&h=300&fit=crop",
    description: "Fresh whole milk from grass-fed cows, pasteurized and homogenized.",
    inStock: true,
    discount: 0
  },
  {
    id: "dairy-002",
    name: "Greek Yogurt",
    category: "Dairy",
    price: 4.99,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&h=300&fit=crop",
    description: "Thick and creamy Greek yogurt, high in protein and probiotics.",
    inStock: true,
    discount: 20
  },
  {
    id: "dairy-003",
    name: "Cheddar Cheese",
    category: "Dairy",
    price: 5.49,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?w=400&h=300&fit=crop",
    description: "Aged cheddar cheese with rich, sharp flavor. Perfect for sandwiches.",
    inStock: true,
    discount: 0
  },
  {
    id: "dairy-004",
    name: "Farm Fresh Eggs",
    category: "Dairy",
    price: 3.99,
    unit: "dozen",
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&h=300&fit=crop",
    description: "Free-range eggs from happy hens, packed with nutrition.",
    inStock: true,
    discount: 0
  },

  // 🍿 Snacks
  {
    id: "snack-001",
    name: "Mixed Nuts",
    category: "Snacks",
    price: 7.99,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1536816579748-4ecb3f03d72a?w=400&h=300&fit=crop",
    description: "Premium roasted mixed nuts - almonds, cashews, walnuts, and pecans.",
    inStock: true,
    discount: 10
  },
  {
    id: "snack-002",
    name: "Granola Bars",
    category: "Snacks",
    price: 4.49,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop",
    description: "Crunchy granola bars with honey, oats, and dark chocolate chips.",
    inStock: true,
    discount: 0
  },
  {
    id: "snack-003",
    name: "Organic Chips",
    category: "Snacks",
    price: 3.49,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&h=300&fit=crop",
    description: "Crispy organic potato chips with sea salt. No artificial flavors.",
    inStock: false,
    discount: 0
  },

  // 🥤 Beverages
  {
    id: "bev-001",
    name: "Fresh Orange Juice",
    category: "Beverages",
    price: 5.99,
    unit: "liter",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=400&h=300&fit=crop",
    description: "100% freshly squeezed orange juice with no added sugar.",
    inStock: true,
    discount: 0
  },
  {
    id: "bev-002",
    name: "Green Smoothie",
    category: "Beverages",
    price: 6.49,
    unit: "bottle",
    image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop",
    description: "Healthy green smoothie with kale, spinach, apple, and ginger.",
    inStock: true,
    discount: 15
  },
  {
    id: "bev-003",
    name: "Sparkling Water",
    category: "Beverages",
    price: 1.49,
    unit: "bottle",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?w=400&h=300&fit=crop",
    description: "Refreshing sparkling mineral water with natural carbonation.",
    inStock: true,
    discount: 0
  },

  // 🍞 Bakery
  {
    id: "bak-001",
    name: "Sourdough Bread",
    category: "Bakery",
    price: 4.99,
    unit: "loaf",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
    description: "Artisan sourdough bread, freshly baked with a crispy crust.",
    inStock: true,
    discount: 0
  },
  {
    id: "bak-002",
    name: "Croissants",
    category: "Bakery",
    price: 5.99,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038024a?w=400&h=300&fit=crop",
    description: "Buttery, flaky croissants baked fresh every morning. Pack of 4.",
    inStock: true,
    discount: 10
  },
  {
    id: "bak-003",
    name: "Blueberry Muffins",
    category: "Bakery",
    price: 6.49,
    unit: "pack",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&h=300&fit=crop",
    description: "Soft, moist blueberry muffins made with real blueberries. Pack of 6.",
    inStock: true,
    discount: 0
  }
];

module.exports = products;
