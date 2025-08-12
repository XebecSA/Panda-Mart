import React, { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import productsData from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("search") || "";
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    let list = productsData;
    if (q) {
      const term = q.toLowerCase();
      list = list.filter(p => p.title.toLowerCase().includes(term) || p.description.toLowerCase().includes(term));
    }
    if (category !== "all") list = list.filter(p => p.category === category);
    return list;
  }, [q, category]);

  const cats = ["all", ...new Set(productsData.map(p => p.category))];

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

      {filtered.length === 0 ? (
        <div className="text-gray-600">No products found.</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
