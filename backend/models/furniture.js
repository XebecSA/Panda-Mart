const mongoose = require("mongoose");

const furnitureSchema = new mongoose.Schema({
  name: String,
  description: String,
  imageUrl: String,
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Furniture", furnitureSchema);
