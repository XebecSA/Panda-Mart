import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import SearchBar from "./SearchBar";
import { ShoppingCartIcon } from "@heroicons/react/24/solid";

export default function Navbar() {
  const { count } = useCart();
  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/");
    window.location.reload();  // force refresh to update UI
  };

  return (
    <header className="bg-white shadow-sm">
      <div className="container px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-xl font-bold text-green-600">Panda-Mart</Link>
          <nav className="hidden md:flex gap-3">
            <Link to="/products" className="text-sm hover:underline">Products</Link>
            <Link to="/furniture" className="text-sm hover:underline">Custom Furniture</Link>
          </nav>
        </div>

        <div className="flex-1 px-4 hidden md:block">
          <SearchBar />
        </div>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="flex items-center gap-2">
            <ShoppingCartIcon className="h-6 w-6 text-gray-700" />
            <span className="text-sm">{count}</span>
          </Link>

          {userInfo ? (
            <>
              <span className="text-sm">Hello, {userInfo.name}</span>
              <button
                onClick={handleLogout}
                className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-sm hover:underline">Login</Link>
              <Link to="/signup" className="text-sm hover:underline">Signup</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
