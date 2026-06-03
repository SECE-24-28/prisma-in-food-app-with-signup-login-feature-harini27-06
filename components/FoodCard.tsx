"use client";

import Image from "next/image";

export default function FoodCard({
  food,
}: {
  food: any;
}) {
  function addToCart(food: any) {
    const existingCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    existingCart.push(food);

    localStorage.setItem(
      "cart",
      JSON.stringify(existingCart)
    );

    
  }

  return (
    <div className="border rounded-xl overflow-hidden shadow-lg">
      <Image
        src={food.image_url}
        alt={food.item_name}
        width={500}
        height={300}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">
        <h2 className="text-2xl font-bold">
          {food.item_name}
        </h2>

        <p>{food.description}</p>

        <div className="flex justify-between mt-4">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
           food.category === "Veg"
           ? "bg-green-500 text-white"
          : "bg-red-500 text-white"}`}>
  {food.category}
</span>
          <span>₹{food.price}</span>
        </div>

        <button onClick={() => addToCart(food)} 
             className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg mt-4 transition duration-300 cursor-pointer shadow-md">
             Add to Cart
        </button>
      </div>
    </div>
  );
}