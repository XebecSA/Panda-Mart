
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import api from "../api/api";

export default function ProductPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const BACKEND_ORIGIN = (import.meta.env.VITE_API_BASE || "http://localhost:5000").replace(/\/api$/, "");

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const res = await api.get(`/products/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error(err);
        setError("Product not found");
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  function imageUrlFor(p) {
    if (!p || !p.image) return "/images/placeholder.png";
    if (p.image.startsWith("/uploads")) return BACKEND_ORIGIN + p.image;
    return p.image;
  }

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (!product) return <div>No product</div>;

  return (
    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
      <div>
        <img src={imageUrlFor(product)} alt={product.title} className="w-full h-96 object-cover" />
      </div>
      <div>
        <h2 className="text-2xl font-bold mb-2">{product.title}</h2>
        <div className="text-xl mb-4">Rs. {product.price}</div>
        <p className="mb-4">{product.description}</p>
        <div className="mb-4">Stock: {product.stock || 0}</div>
        <div className="flex items-center gap-2 mb-4">
          <input type="number" value={qty} min={1} onChange={(e)=>setQty(Number(e.target.value))} className="border p-2 w-24" />
          <button onClick={()=>addToCart(product, qty)} className="bg-green-600 text-white px-4 py-2 rounded">Add to cart</button>
        </div>
      </div>
    </div>
  );
}
