import React from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";

export default function Home() {
  const featured = products.slice(0, 4);
  return (
    <div>
      <section className="bg-green-50 p-8 rounded mb-6">
        <div className="container px-4">
          <h1 className="text-3xl font-bold text-green-700">Welcome to Panda-Mart</h1>
          <p className="mt-2 text-gray-700 max-w-2xl">Fast groceries, snacks, meat and customizable furniture — delivered near you.</p>
          <div className="mt-4">
            <Link to="/products" className="bg-green-600 text-white px-4 py-2 rounded">Shop Now</Link>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Featured</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  );
}
