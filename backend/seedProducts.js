require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/product');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pandamart';

const samples = [
  { title: 'Fresh Milk', price: 120, category: 'dairy', description: 'Local farm milk', image: '/uploads/milk.jpg', stock: 50 },
  { title: 'Potato (1kg)', price: 80, category: 'vegetable', description: 'Fresh potatoes', image: '/uploads/potato.jpg', stock: 200 },
  { title: 'Tomato (1kg)', price: 90, category: 'vegetable', description: 'Red tomatoes', image: '/uploads/tomato.jpg', stock: 150 },
  { title: 'Eggs (pack)', price: 180, category: 'dairy', description: 'Pack of 12 eggs', image: '/uploads/eggs.jpg', stock: 100 },
  { title: 'Butter', price: 250, category: 'dairy', description: 'Creamy butter', image: '/uploads/butter.jpg', stock: 60 }
];

async function seed() {
  await mongoose.connect(MONGODB_URI);
  await Product.deleteMany({});
  await Product.insertMany(samples);
  console.log('Seeded products');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
