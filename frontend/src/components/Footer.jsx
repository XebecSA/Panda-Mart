import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-4 gap-6 text-gray-700 text-sm">

        {/* About */}
        <div>
          <h4 className="font-semibold mb-3 text-green-700">About Panda-Mart</h4>
          <p>
            Panda-Mart offers fresh vegetables, snacks, meats, and customizable furniture with fast delivery and excellent customer service.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-3 text-green-700">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-green-600">Home</Link></li>
            <li><Link to="/products" className="hover:text-green-600">Products</Link></li>
            <li><Link to="/furniture" className="hover:text-green-600">Furniture</Link></li>
            <li><Link to="/cart" className="hover:text-green-600">Cart</Link></li>
          </ul>
        </div>

        {/* Help */}
        <div>
          <h4 className="font-semibold mb-3 text-green-700">Help</h4>
          <ul className="space-y-2">
            <li><Link to="/login" className="hover:text-green-600">Login</Link></li>
            <li><Link to="/signup" className="hover:text-green-600">Signup</Link></li>
            <li><a href="#" className="hover:text-green-600">FAQ</a></li>
            <li><a href="#" className="hover:text-green-600">Contact Us</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-semibold mb-3 text-green-700">Newsletter</h4>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              type="submit"
              className="bg-green-600 text-white px-4 rounded-r-md hover:bg-green-700"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-gray-200 py-4 text-center text-gray-600 text-xs">
        © {new Date().getFullYear()} Panda-Mart. Built with ❤️.
      </div>
    </footer>
  );
}
