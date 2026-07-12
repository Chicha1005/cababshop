"use client";

import { useCart } from "../context/CartContext";

export default function Header() {
  const { cartCount } = useCart();

  return (
    <header className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-3xl font-bold tracking-wide">
          CABABSHOP
        </h1>

        {/* Search */}
        <div className="flex-1 mx-8">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full px-4 py-2 rounded-lg text-black"
          />
        </div>

        {/* Menu */}
        <div className="flex items-center gap-6">
          <button>🛍 Shop</button>
          <button>👤 Login</button>

          <button className="font-bold">
            🛒 Cart ({cartCount})
          </button>
        </div>

      </div>
    </header>
  );
}