"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logout from "@/components/LogOut";

export default function Navbar() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    function updateCartCount() {
      const cart = JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

      setCartCount(cart.length);
    }

    updateCartCount();

    window.addEventListener("storage", updateCartCount);

    const interval = setInterval(
      updateCartCount,
      500
    );

    return () => {
      window.removeEventListener(
        "storage",
        updateCartCount
      );

      clearInterval(interval);
    };
  }, []);

  return (
    <nav className="flex items-center justify-between px-8 py-4 border-b">
      <div className="flex items-center gap-12">
        <h1 className="text-2xl font-bold">
           Food Ordering
        </h1>

        <div className="flex gap-6 text-lg">
          <Link
            href="/"
            className="hover:text-orange-500 transition"
          >
            Home
          </Link>

          <Link
            href="/menu"
            className="hover:text-orange-500 transition"
          >
            Menu
          </Link>

          <Link
            href="/cart"
            className="hover:text-orange-500 transition"
          >
             Cart ({cartCount})
          </Link>
        </div>
      </div>

      <Logout />
    </nav>
  );
}