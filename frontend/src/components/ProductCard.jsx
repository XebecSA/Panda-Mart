import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  const imgSrc = product.image && (product.image.startsWith('http') || product.image.startsWith('data:')) ? product.image : (import.meta.env.VITE_API_BASE ? import.meta.env.VITE_API_BASE.replace('/api','') + product.image : product.image);

  return (
    <div className="bg-white rounded shadow p-4 flex flex-col">
      <Link to={`/product/${product.id}`} className="block mb-3">
        <img src={imgSrc} alt={product.title} className="w-full h-40 object-cover rounded" />
      </Link>
      <div className="flex-1">
        <Link to={`/product/${product.id}`} className="text-sm font-semibold hover:underline">{product.title}</Link>
        <p className="text-xs text-gray-500 mt-1">{product.category}</p>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-lg font-bold">Rs {product.price}</div>
        <button onClick={() => addToCart(product, 1)} className="bg-green-600 text-white px-3 py-1 rounded">Add</button>
      </div>
    </div>
  );
}
