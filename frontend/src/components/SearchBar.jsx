import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  function onSubmit(e) {
    e.preventDefault();
    const qs = q.trim();
    navigate(`/products${qs ? `?search=${encodeURIComponent(qs)}` : ""}`);
  }

  return (
    <form onSubmit={onSubmit} className="w-full">
      <div className="flex">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search products..."
          className="w-full border rounded-l-md px-3 py-2 focus:outline-none"
        />
        <button className="bg-green-600 text-white px-4 rounded-r-md">Search</button>
      </div>
    </form>
  );
}
