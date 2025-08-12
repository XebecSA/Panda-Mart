require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');  // use the correct path
const productRoutes = require('./routes/productRoutes');
const furnitureRoutes = require('./routes/furnitureRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));  // serve uploaded images

// Routes
app.use('/api/products', productRoutes);
app.use('/api/furniture', furnitureRoutes);
app.use('/api/auth', authRoutes);

// Health check endpoint
app.get('/', (req, res) => {
  res.send('Panda-Mart backend running');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
