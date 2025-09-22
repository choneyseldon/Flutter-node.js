const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Enable CORS for all origins (needed for Flutter Web)
app.use(cors({
  origin: true,
  credentials: true
}));

app.use(express.json());
app.use('/images', express.static('public/images'));

const products = [
  {
    id: 1,
    name: "Ceased to live",
    price: 123,
    image: "http://localhost:3000/images/1.jpg",
    artist: "Frank Eniola",
    category: "Painting",
    description: "Bold colors and a versatile pattern garden ornament",
    dimensions: "24 inches x 16 inches",
    weight: "9 lb"
  },
  {
    id: 2,
    name: "Red valentine",
    price: 123,
    image: "http://localhost:3000/images/2.jpg",
    artist: "Boa Wise",
    category: "Painting",
    description: "Vibrant red abstract composition with emotional depth",
    dimensions: "20 inches x 24 inches",
    weight: "7 lb"
  },
  {
    id: 3,
    name: "Summer reflections",
    price: 84,
    image: "http://localhost:3000/images/3.jpg",
    artist: "Lia Strongman",
    category: "Painting",
    description: "Cool blue tones capturing summer memories",
    dimensions: "18 inches x 22 inches",
    weight: "6 lb"
  },
  {
    id: 4,
    name: "Fisherman's bait",
    price: 94,
    image: "http://localhost:3000/images/4.jpg",
    artist: "Lia Strongman",
    category: "Drawing",
    description: "Detailed black and white sketch of maritime life",
    dimensions: "16 inches x 20 inches",
    weight: "4 lb"
  },
  {
    id: 5,
    name: "Serenpidity",
    price: 94,
    image: "http://localhost:3000/images/5.jpg",
    artist: "Lia Strongman",
    category: "Painting",
    description: "flower field with a soft pastel color palette",
    dimensions: "16 inches x 20 inches",
    weight: "4 lb"
  },
  {
    id: 6,
    name: "The Greatest",
    price: 110,
    image: "http://localhost:3000/images/6.jpg",
    artist: "Lia Strongman",
    category: "Sculpture",
    description: "A modern sculpture with sleek lines and a metallic finish",
    dimensions: "12 inches x 12 inches x 24 inches",
    weight: "15 lb"
  }
];

// Get all products
app.get('/products', (req, res) => {
  console.log('API Request received for all products');
  res.json(products);
});

// Get single product
app.get('/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  console.log(`API Request received for product ID: ${id}`);
  
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

app.listen(port, () => {
  console.log(`API server running at http://localhost:${port}`);
  console.log(`Test products at: http://localhost:${port}/products`);
});