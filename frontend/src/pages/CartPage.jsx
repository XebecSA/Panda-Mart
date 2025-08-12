import React from "react";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, updateQty, removeFromCart, total, clearCart } = useCart();

  if (!items.length) return <div>Your cart is empty.</div>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Your Cart</h2>
      <div className="space-y-4">
        {items.map(it => (
          <div key={it.id} className="flex items-center gap-4 bg-white p-4 rounded shadow">
            <img src={it.image} alt={it.title} className="w-24 h-24 object-cover rounded" />
            <div className="flex-1">
              <div className="font-semibold">{it.title}</div>
              <div className="text-sm text-gray-500">Rs {it.price}</div>
              <div className="mt-2 flex items-center gap-2">
                <button onClick={() => updateQty(it.id, it.qty-1)} className="px-2 py-1 border rounded">-</button>
                <input value={it.qty} onChange={(e) => updateQty(it.id, Number(e.target.value)||1)} className="w-16 text-center border rounded px-2 py-1" />
                <button onClick={() => updateQty(it.id, it.qty+1)} className="px-2 py-1 border rounded">+</button>
                <button onClick={() => removeFromCart(it.id)} className="ml-4 text-red-600">Remove</button>
              </div>
            </div>
            <div className="text-right font-semibold">Rs {it.qty * it.price}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div>
          <button onClick={clearCart} className="text-sm text-red-600">Clear cart</button>
        </div>
        <div className="text-lg font-bold">Total: Rs {total}</div>
      </div>
    </div>
  );
}
