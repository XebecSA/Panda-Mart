
import React, { useEffect, useState } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const BACKEND_ORIGIN = (import.meta.env.VITE_API_BASE || "http://localhost:5000").replace(/\/api$/, "");

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get("/products");
        setFeatured(res.data.slice(0, 4));
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, []);

  function imageUrlFor(p) {
    if (!p.image) return "/images/placeholder.png";
    if (p.image.startsWith("/uploads")) return BACKEND_ORIGIN + p.image;
    return p.image;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Welcome to Panda-Mart</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {featured.map(p => (
          <div key={p._id || p.id} className="border rounded p-2">
            <Link to={`/product/${p._id || p.id}`}>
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
