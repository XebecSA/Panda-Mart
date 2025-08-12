// Small sample dataset so frontend works without backend.
// Replace or fetch from backend later.

const products = [
  {
    id: "1",
    title: "Fresh Tomato (1 kg)",
    price: 120,
    category: "vegetables",
    image: "/images/tomato.jpg",
    description: "Fresh locally-grown tomatoes, packed 1kg.",
    stock: 50
  },
  {
    id: "2",
    title: "Organic Potatoes (1 kg)",
    price: 90,
    category: "vegetables",
    image: "/images/placeholder.png",
    description: "Clean and firm potatoes.",
    stock: 80
  },
  {
    id: "3",
    title: "Sliced Chicken (500 g)",
    price: 350,
    category: "meat",
    image: "/images/placeholder.png",
    description: "Fresh sliced chicken, vacuum packed.",
    stock: 30
  },
  {
    id: "4",
    title: "Pack of Chips",
    price: 75,
    category: "snacks",
    image: "/images/placeholder.png",
    description: "Crunchy salted snack.",
    stock: 200
  }
];

export default products;
