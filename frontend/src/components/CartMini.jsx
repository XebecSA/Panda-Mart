import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartMini() {
  const { items, total } = useCart();

  if (!items.length) return <div className="text-xs">Cart is empty</div>;

  return (
    <div className="bg-white shadow rounded p-3 w-64">
      {items.slice(0,4).map(it => (
        <div key={it.id} className="flex gap-2 items-center mb-2">
          <img src={it.image} className="w-12 h-12 object-cover rounded" />
          <div className="text-sm">
            <div>{it.title}</div>
            <div className="text-xs text-gray-500">{it.qty} × Rs {it.price}</div>
          </div>
        </div>
      ))}
      <div className="pt-2 border-t text-right">
        <div className="font-semibold">Total: Rs {total}</div>
        <Link to="/cart" className="text-sm text-blue-600">View cart</Link>
      </div>
    </div>
  );
}
