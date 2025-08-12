require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const furnitureRoutes = require("./routes/furnitureRoutes");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();

// Connect MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));  // serve uploaded images

// Routes
app.use("/api/products", productRoutes);
app.use("/api/furniture", furnitureRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

// Basic health check
app.use("/api/admin/algorithms", require("./routes/algorithmRoutes"));

app.get("/", (req, res) => {
  res.send("Panda-Mart backend running");
});

module.exports = app;
