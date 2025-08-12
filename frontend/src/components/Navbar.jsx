import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import SearchBar from "./SearchBar";
import { ShoppingCartIcon, UserIcon } from "@heroicons/react/24/solid";

export default function Navbar() {
  const { count } = useCart();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Left: Logo and Navigation Links */}
        <div className="flex items-center gap-6">
          <Link to="/" className="text-xl font-bold text-green-600">
            Panda-Mart
          </Link>
          <nav className="hidden md:flex gap-4">
            <NavLink
              to="/products"
              className={({ isActive }) =>
                isActive ? "text-green-600 font-semibold" : "hover:underline text-gray-700"
              }
            >
              Products
            </NavLink>
            <NavLink
              to="/furniture"
              className={({ isActive }) =>
                isActive ? "text-green-600 font-semibold" : "hover:underline text-gray-700"
              }
            >
              Custom Furniture
            </NavLink>
          </nav>
        </div>

        {/* Center: Search Bar */}
        <div className="flex-1 px-6 hidden md:block">
          <SearchBar />
        </div>

        {/* Right: Signup, Login, Cart */}
        <div className="flex items-center gap-6 text-gray-700">
          <NavLink
            to="/signup"
            className={({ isActive }) =>
              isActive
                ? "flex items-center gap-1 text-green-600 font-semibold"
                : "flex items-center gap-1 hover:text-green-600"
            }
          >
            <UserIcon className="h-5 w-5" />
            <span>Signup</span>
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) =>
              isActive
                ? "text-green-600 font-semibold"
                : "hover:text-green-600"
            }
          >
            Login
          </NavLink>

          <Link
            to="/cart"
            className="relative flex items-center hover:text-green-600"
          >
            <ShoppingCartIcon className="h-6 w-6" />
            {count > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
