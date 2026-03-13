// src/data/products.js

export const categories = [
  { id: 0,  name: "All",           emoji: "✦" },
  { id: 1,  name: "Vegetables",    emoji: "🥦" },
  { id: 2,  name: "Fruits",        emoji: "🍎" },
  { id: 3,  name: "Dairy",         emoji: "🥛" },
  { id: 4,  name: "Snacks",        emoji: "🍿" },
  { id: 5,  name: "Beverages",     emoji: "🧃" },
  { id: 6,  name: "Bakery",        emoji: "🍞" },
  { id: 7,  name: "Meat",          emoji: "🥩" },
  { id: 8,  name: "Frozen",        emoji: "🧊" },
  { id: 9,  name: "Cleaning",      emoji: "🧹" },
  { id: 10, name: "Personal Care", emoji: "🧴" },
  { id: 11, name: "Staples",       emoji: "🌾" },
  { id: 12, name: "Instant",       emoji: "🍜" },
];

export const products = [
  // ── Vegetables ──────────────────────────────────────────
  { id: "1",  name: "Fresh Broccoli",      price: 40,  mrp: 55,  unit: "500g",    cat: "Vegetables",    emoji: "🥦", img: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 120, tag: "Organic" },
  { id: "9",  name: "Spinach",             price: 30,  mrp: 40,  unit: "250g",    cat: "Vegetables",    emoji: "🥬", img: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.3, rev: 88,  tag: "Organic" },
  { id: "16", name: "Tomatoes",            price: 35,  mrp: 45,  unit: "500g",    cat: "Vegetables",    emoji: "🍅", img: "https://images.unsplash.com/photo-1546470427-e212a44f75a4?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.4, rev: 132 },
  { id: "21", name: "Onions",              price: 40,  mrp: 50,  unit: "1 kg",    cat: "Vegetables",    emoji: "🧅", img: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.3, rev: 200 },
  { id: "22", name: "Potatoes",            price: 30,  mrp: 38,  unit: "1 kg",    cat: "Vegetables",    emoji: "🥔", img: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 310 },
  { id: "23", name: "Capsicum",            price: 45,  mrp: 60,  unit: "250g",    cat: "Vegetables",    emoji: "🫑", img: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.2, rev: 75  },
  { id: "24", name: "Carrots",             price: 35,  mrp: 45,  unit: "500g",    cat: "Vegetables",    emoji: "🥕", img: "https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.4, rev: 98,  tag: "Fresh" },
  { id: "25", name: "Cucumber",            price: 25,  mrp: 30,  unit: "2 pcs",   cat: "Vegetables",    emoji: "🥒", img: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.1, rev: 60  },

  // ── Fruits ───────────────────────────────────────────────
  { id: "2",  name: "Red Apples",          price: 120, mrp: 150, unit: "1 kg",    cat: "Fruits",        emoji: "🍎", img: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.7, rev: 200, tag: "Fresh" },
  { id: "10", name: "Bananas",             price: 50,  mrp: 60,  unit: "1 dozen", cat: "Fruits",        emoji: "🍌", img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.6, rev: 210 },
  { id: "26", name: "Watermelon",          price: 80,  mrp: 100, unit: "1 pc",    cat: "Fruits",        emoji: "🍉", img: "https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.8, rev: 175 },
  { id: "27", name: "Grapes",              price: 90,  mrp: 110, unit: "500g",    cat: "Fruits",        emoji: "🍇", img: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 88  },
  { id: "28", name: "Mango",               price: 110, mrp: 140, unit: "1 kg",    cat: "Fruits",        emoji: "🥭", img: "https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.9, rev: 450, tag: "Seasonal" },
  { id: "29", name: "Papaya",              price: 60,  mrp: 80,  unit: "1 pc",    cat: "Fruits",        emoji: "🍈", img: "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.3, rev: 66  },

  // ── Dairy ────────────────────────────────────────────────
  { id: "3",  name: "Full Cream Milk",     price: 58,  mrp: 60,  unit: "1 L",     cat: "Dairy",         emoji: "🥛", img: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.8, rev: 340 },
  { id: "11", name: "Cheddar Cheese",      price: 180, mrp: 200, unit: "200g",    cat: "Dairy",         emoji: "🧀", img: "https://images.unsplash.com/photo-1618164436241-4473940d1f5c?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.7, rev: 95  },
  { id: "15", name: "Farm Eggs",           price: 72,  mrp: 80,  unit: "12 pcs",  cat: "Dairy",         emoji: "🥚", img: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.9, rev: 500 },
  { id: "20", name: "Greek Yogurt",        price: 90,  mrp: 100, unit: "400g",    cat: "Dairy",         emoji: "🫙", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.7, rev: 163, tag: "Probiotic" },
  { id: "30", name: "Butter",              price: 55,  mrp: 60,  unit: "100g",    cat: "Dairy",         emoji: "🧈", img: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.6, rev: 220 },
  { id: "31", name: "Paneer",              price: 85,  mrp: 100, unit: "200g",    cat: "Dairy",         emoji: "🥛", img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.8, rev: 380, tag: "Fresh" },

  // ── Snacks ───────────────────────────────────────────────
  { id: "4",  name: "Lay's Classic Chips", price: 20,  mrp: 20,  unit: "26g",     cat: "Snacks",        emoji: "🥔", img: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.3, rev: 98  },
  { id: "12", name: "Dark Chocolate",      price: 75,  mrp: 90,  unit: "100g",    cat: "Snacks",        emoji: "🍫", img: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.8, rev: 312 },
  { id: "32", name: "Biscuits",            price: 30,  mrp: 30,  unit: "200g",    cat: "Snacks",        emoji: "🍪", img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.4, rev: 185 },
  { id: "33", name: "Namkeen Mix",         price: 45,  mrp: 50,  unit: "200g",    cat: "Snacks",        emoji: "🌾", img: "https://images.unsplash.com/photo-1585670213716-dd45b9af27fb?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.2, rev: 77  },
  { id: "34", name: "Popcorn",             price: 40,  mrp: 50,  unit: "100g",    cat: "Snacks",        emoji: "🍿", img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 142 },

  // ── Beverages ────────────────────────────────────────────
  { id: "5",  name: "Orange Juice",        price: 95,  mrp: 110, unit: "1 L",     cat: "Beverages",     emoji: "🍊", img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.4, rev: 75  },
  { id: "13", name: "Green Tea",           price: 120, mrp: 140, unit: "25 bags", cat: "Beverages",     emoji: "🍵", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 145, tag: "Healthy" },
  { id: "17", name: "Mango Juice",         price: 85,  mrp: 95,  unit: "1 L",     cat: "Beverages",     emoji: "🥭", img: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.6, rev: 89  },
  { id: "35", name: "Coconut Water",       price: 40,  mrp: 50,  unit: "200ml",   cat: "Beverages",     emoji: "🥥", img: "https://images.unsplash.com/photo-1581996323777-11e69e3e4b56?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.7, rev: 200, tag: "Natural" },
  { id: "36", name: "Cold Coffee",         price: 70,  mrp: 85,  unit: "200ml",   cat: "Beverages",     emoji: "☕", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 115 },
  { id: "37", name: "Nimbu Paani",         price: 25,  mrp: 30,  unit: "250ml",   cat: "Beverages",     emoji: "🍋", img: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.4, rev: 90  },

  // ── Bakery ───────────────────────────────────────────────
  { id: "6",  name: "Whole Wheat Bread",   price: 45,  mrp: 50,  unit: "400g",    cat: "Bakery",        emoji: "🍞", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.6, rev: 180, tag: "Healthy" },
  { id: "14", name: "Croissants",          price: 80,  mrp: 90,  unit: "4 pcs",   cat: "Bakery",        emoji: "🥐", img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.4, rev: 67  },
  { id: "38", name: "Pav Bread",           price: 30,  mrp: 35,  unit: "6 pcs",   cat: "Bakery",        emoji: "🍞", img: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 250 },
  { id: "39", name: "Cake Slice",          price: 60,  mrp: 75,  unit: "1 pc",    cat: "Bakery",        emoji: "🎂", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.7, rev: 130 },

  // ── Meat ─────────────────────────────────────────────────
  { id: "7",  name: "Chicken Breast",      price: 220, mrp: 260, unit: "500g",    cat: "Meat",          emoji: "🍗", img: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 150 },
  { id: "40", name: "Chicken Curry Cut",   price: 180, mrp: 210, unit: "500g",    cat: "Meat",          emoji: "🥩", img: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.6, rev: 210 },
  { id: "41", name: "Fish (Rohu)",         price: 160, mrp: 200, unit: "500g",    cat: "Meat",          emoji: "🐟", img: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.4, rev: 95  },
  { id: "42", name: "Mutton Keema",        price: 350, mrp: 400, unit: "500g",    cat: "Meat",          emoji: "🥩", img: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.7, rev: 88  },

  // ── Frozen ───────────────────────────────────────────────
  { id: "8",  name: "Frozen Peas",         price: 65,  mrp: 80,  unit: "500g",    cat: "Frozen",        emoji: "🫛", img: "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.2, rev: 62  },
  { id: "43", name: "Frozen Corn",         price: 70,  mrp: 85,  unit: "500g",    cat: "Frozen",        emoji: "🌽", img: "https://images.unsplash.com/photo-1601598851547-4302969d0614?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.3, rev: 58  },
  { id: "44", name: "Ice Cream Vanilla",   price: 90,  mrp: 110, unit: "500ml",   cat: "Frozen",        emoji: "🍦", img: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.8, rev: 320 },

  // ── Cleaning ─────────────────────────────────────────────
  { id: "18", name: "Dishwash Liquid",     price: 65,  mrp: 75,  unit: "500ml",   cat: "Cleaning",      emoji: "🫧", img: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.3, rev: 55  },
  { id: "45", name: "Floor Cleaner",       price: 80,  mrp: 95,  unit: "1 L",     cat: "Cleaning",      emoji: "🧹", img: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.4, rev: 72  },
  { id: "46", name: "Toilet Cleaner",      price: 55,  mrp: 65,  unit: "500ml",   cat: "Cleaning",      emoji: "🚽", img: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.2, rev: 44  },
  { id: "47", name: "Detergent Powder",    price: 110, mrp: 130, unit: "1 kg",    cat: "Cleaning",      emoji: "🧺", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 130 },

  // ── Personal Care ────────────────────────────────────────
  { id: "19", name: "Shampoo",             price: 135, mrp: 160, unit: "200ml",   cat: "Personal Care", emoji: "🧴", img: "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 74  },
  { id: "48", name: "Soap Bar",            price: 35,  mrp: 40,  unit: "2 pcs",   cat: "Personal Care", emoji: "🧼", img: "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.4, rev: 190 },
  { id: "49", name: "Toothpaste",          price: 60,  mrp: 70,  unit: "150g",    cat: "Personal Care", emoji: "🪥", img: "https://images.unsplash.com/photo-1559590800-b34ba43d4a90?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.6, rev: 250 },
  { id: "50", name: "Face Wash",           price: 95,  mrp: 115, unit: "100ml",   cat: "Personal Care", emoji: "🧴", img: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 88  },
  { id: "51", name: "Hand Sanitizer",      price: 65,  mrp: 80,  unit: "100ml",   cat: "Personal Care", emoji: "🤲", img: "https://images.unsplash.com/photo-1584744982491-665216d95f8b?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.7, rev: 300, tag: "99.9%" },

  // ── Staples ──────────────────────────────────────────────
  { id: "52", name: "Basmati Rice",        price: 130, mrp: 150, unit: "1 kg",    cat: "Staples",       emoji: "🌾", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.8, rev: 420, tag: "Premium" },
  { id: "53", name: "Toor Dal",            price: 100, mrp: 120, unit: "500g",    cat: "Staples",       emoji: "🫘", img: "https://images.unsplash.com/photo-1585996856956-a9e76e1ffb28?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.6, rev: 290 },
  { id: "54", name: "Whole Wheat Flour",   price: 65,  mrp: 75,  unit: "1 kg",    cat: "Staples",       emoji: "🌾", img: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 180 },
  { id: "55", name: "Cooking Oil",         price: 140, mrp: 160, unit: "1 L",     cat: "Staples",       emoji: "🫙", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.6, rev: 350 },
  { id: "56", name: "Sugar",               price: 55,  mrp: 60,  unit: "1 kg",    cat: "Staples",       emoji: "🍬", img: "https://images.unsplash.com/photo-1536304993881-ff86e2012d8e?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.4, rev: 140 },
  { id: "57", name: "Salt",                price: 20,  mrp: 22,  unit: "1 kg",    cat: "Staples",       emoji: "🧂", img: "https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.5, rev: 200 },

  // ── Instant ──────────────────────────────────────────────
  { id: "58", name: "Maggi Noodles",       price: 14,  mrp: 14,  unit: "70g",     cat: "Instant",       emoji: "🍜", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.8, rev: 800 },
  { id: "59", name: "Oats",               price: 95,  mrp: 110, unit: "500g",    cat: "Instant",       emoji: "🥣", img: "https://images.unsplash.com/photo-1495214783159-3503fd1b572d?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.7, rev: 230, tag: "Healthy" },
  { id: "60", name: "Soup Packet",         price: 30,  mrp: 35,  unit: "1 sachet",cat: "Instant",       emoji: "🍲", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=400&h=300&q=80", rating: 4.3, rev: 88  },
];
