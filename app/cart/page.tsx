"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { placeOrder } from "@/actions/order";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const items = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const groupedItems: any = {};

    items.forEach((item: any) => {
      if (groupedItems[item.item_id]) {
        groupedItems[item.item_id].quantity += 1;
      } else {
        groupedItems[item.item_id] = {
          ...item,
          quantity: 1,
        };
      }
    });

    setCart(Object.values(groupedItems));
  }, []);

  function updateCart(updatedCart: any[]) {
    setCart(updatedCart);

    const expandedCart: any[] = [];

    updatedCart.forEach((item) => {
      for (let i = 0; i < item.quantity; i++) {
        expandedCart.push(item);
      }
    });

    localStorage.setItem(
      "cart",
      JSON.stringify(expandedCart)
    );
  }

  function increaseQty(id: number) {
    const updated = cart.map((item) =>
      item.item_id === id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    );

    updateCart(updated);
  }

  function decreaseQty(id: number) {
    const updated = cart
      .map((item) =>
        item.item_id === id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCart(updated);
  }

  function removeItem(id: number) {
    const updated = cart.filter(
      (item) => item.item_id !== id
    );

    updateCart(updated);
  }

  const total = cart.reduce(
    (sum, item) =>
      sum +
      Number(item.price) *
        Number(item.quantity),
    0
  );

  async function handlePlaceOrder() {
    const result = await placeOrder(total);

    if (result.success) {
      localStorage.removeItem("cart");
      router.push("/order-success");
    }
  }

  return (
    <div className="p-8">
      <h1 className="text-5xl font-bold mb-8 text-center">
         Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20">
          <div className="text-8xl mb-6">
            
          </div>

          <h2 className="text-4xl font-bold mb-4">
            Your Cart is Empty
          </h2>

          <p className="text-gray-400 mb-6">
            Looks like you haven't added any food yet.
          </p>

          <a
            href="/menu"
            className="bg-orange-500 hover:bg-orange-600 px-6 py-3 rounded-lg text-white font-semibold"
          >
            Browse Menu
          </a>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.item_id}
              className="border rounded-xl p-5 mb-5 flex gap-6 items-center"
            >
              <Image
                src={item.image_url}
                alt={item.item_name}
                width={180}
                height={180}
                className="rounded-lg object-cover"
              />

              <div className="flex-1">
                <h2 className="text-3xl font-bold">
                  {item.item_name}
                </h2>

                <p className="mt-2 text-lg">
                  Price: ₹{item.price}
                </p>

                <p className="mt-2 font-semibold text-green-500">
                  Subtotal: ₹
                  {Number(item.price) *
                    Number(item.quantity)}
                </p>

                <div className="flex gap-3 items-center mt-4">
                  <button
                    onClick={() =>
                      decreaseQty(item.item_id)
                    }
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >
                    -
                  </button>

                  <span className="text-lg">
                    Qty: {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQty(item.item_id)
                    }
                    className="bg-green-500 text-white px-4 py-2 rounded"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() =>
                    removeItem(item.item_id)
                  }
                  className="mt-4 bg-red-700 text-white px-4 py-2 rounded"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="mt-8">
            <h2 className="text-4xl font-bold">
              Total: ₹{total}
            </h2>

            <button
              onClick={handlePlaceOrder}
              className="mt-6 bg-green-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-green-700"
            >
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}