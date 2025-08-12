import React, { useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) return <div>Product not found.</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div>
        <img src={product.image} alt={product.title} className="w-full h-96 object-cover rounded" />
      </div>

      <div className="md:col-span-2">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="mt-2 text-gray-600">{product.description}</p>
        <div className="mt-4">
          <div className="text-2xl font-bold">Rs {product.price}</div>
          <div className="mt-3 flex items-center gap-2">
            <button onClick={() => setQty(q => Math.max(1, q-1))} className="px-3 py-1 border rounded">-</button>
            <input value={qty} onChange={(e)=>setQty(Number(e.target.value)||1)} className="w-16 text-center border rounded px-2 py-1" />
            <button onClick={() => setQty(q => Math.min(q+1, product.stock || 999))} className="px-3 py-1 border rounded">+</button>
            <button onClick={()=>addToCart(product, qty)} className="ml-4 bg-green-600 text-white px-4 py-2 rounded">Add to cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
