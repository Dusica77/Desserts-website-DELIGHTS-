const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Dessert API Running!' });
});

// Mock data for desserts
app.get('/api/desserts', (req, res) => {
  const desserts = [
    {
      id: 1,
      name: "Chocolate Lava Cake",
      price: 8.99,
      image: "https://via.placeholder.com/300x200/8B4513/FFFFFF?text=Lava+Cake",
      description: "Warm chocolate cake with molten center",
      category: "cakes",
      tags: ["🍫 Chocolate", "🔥 Warm", "⭐ Popular"]
    },
    {
      id: 2,
      name: "Tiramisu",
      price: 7.50,
      image: "https://via.placeholder.com/300x200/A0522D/FFFFFF?text=Tiramisu",
      description: "Classic Italian coffee-flavored dessert",
      category: "cakes",
      tags: ["☕ Coffee", "🇮🇹 Italian", "🍰 Layered"]
    },
    {
      id: 3,
      name: "Macaron Box",
      price: 12.99,
      image: "https://via.placeholder.com/300x200/D2691E/FFFFFF?text=Macarons",
      description: "Assorted French macarons",
      category: "pastries",
      tags: ["🇫🇷 French", "🌈 Colorful", "💫 Delicate"]
    },
    {
      id: 4,
      name: "Brownie Sundae",
      price: 9.99,
      image: "https://via.placeholder.com/300x200/CD853F/FFFFFF?text=Brownie+Sundae",
      description: "Warm brownie with ice cream and fudge",
      category: "ice-cream",
      tags: ["🍦 Ice Cream", "🍫 Fudge", "😋 Comfort"]
    },
    {
      id: 5,
      name: "Red Velvet Cupcake",
      price: 4.99,
      image: "https://via.placeholder.com/300x200/8B4513/FFFFFF?text=Red+Velvet",
      description: "Classic red velvet with cream cheese frosting",
      category: "cupcakes",
      tags: ["🔴 Red Velvet", "🧁 Cupcake", "✨ Classic"]
    },
    {
      id: 6,
      name: "Cheesecake Slice",
      price: 6.50,
      image: "https://via.placeholder.com/300x200/A0522D/FFFFFF?text=Cheesecake",
      description: "Creamy New York style cheesecake",
      category: "cakes",
      tags: ["🧀 Creamy", "🍓 Berry", "😍 Rich"]
    }
  ];
  res.json(desserts);
});

// Cart endpoints
let cart = [];

app.post('/api/cart', (req, res) => {
  const { product, quantity = 1 } = req.body;
  const existingItem = cart.find(item => item.id === product.id);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
  
  res.json({ success: true, cart });
});

app.get('/api/cart', (req, res) => {
  res.json(cart);
});

app.delete('/api/cart/:id', (req, res) => {
  const { id } = req.params;
  cart = cart.filter(item => item.id !== parseInt(id));
  res.json({ success: true, cart });
});

app.delete('/api/cart', (req, res) => {
  cart = [];
  res.json({ success: true, cart });
});

// Start server
app.listen(PORT, () => {
  console.log(` Dessert API Server running on port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});