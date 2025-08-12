
import React, { useEffect, useState } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const BACKEND_ORIGIN = (import.meta.env.VITE_API_BASE || "http://localhost:5000").replace(/\/api$/, "");

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

  const cats = ["all", ...new Set(products.map(p => p.category))];

  function imageUrlFor(p) {
    if (!p.image) return "/images/placeholder.png";
    if (p.image.startsWith("/uploads")) return BACKEND_ORIGIN + p.image;
    return p.image;
  }

  const shown = category === "all" ? products : products.filter(p => p.category === category);

  if (loading) return <div>Loading products...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Products</h2>
        <div>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded px-2 py-1">
            {cats.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {shown.map(p => (
          <div key={p._id || p.id} className="border rounded p-2">
            <Link to={`/product/${p._id || p.id}`} className="block">
              <img src={imageUrlFor(p)} alt={p.title} className="w-full h-40 object-cover mb-2" />
              <div className="font-semibold">{p.title}</div>
              <div className="text-sm">Rs. {p.price}</div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
