const Furniture = require("../models/furniture");

exports.uploadFurniture = async (req, res) => {
  try {
    const { name, description } = req.body;
    const imageUrl = req.file ? `/uploads/furniture_designs/${req.file.filename}` : "";

    const furniture = new Furniture({
      name,
      description,
      imageUrl,
    });

    await furniture.save();
    res.status(201).json({ message: "Furniture design uploaded", furniture });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
