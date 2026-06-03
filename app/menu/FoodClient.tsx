"use client";

import { useState } from "react";
import FoodList from "@/components/FoodList";
import Search from "@/components/Search";

export default function FoodClient({
  foods,
}: {
  foods: any[];
}) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("");

  const filteredFoods = foods
    .filter((food) => {
      const matchesSearch = food.item_name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        food.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOrder === "low") {
        return Number(a.price) - Number(b.price);
      }

      if (sortOrder === "high") {
        return Number(b.price) - Number(a.price);
      }

      return 0;
    });

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-6">
        Menu
      </h1>

      <Search
        search={search}
        setSearch={setSearch}
      />

      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={() => setCategory("All")}
          className="px-4 py-2 border rounded"
        >
          All
        </button>

        <button
          onClick={() => setCategory("Veg")}
          className="px-4 py-2 bg-green-600 text-white rounded"
        >
          Veg
        </button>

        <button
          onClick={() => setCategory("NonVeg")}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          NonVeg
        </button>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border px-4 py-2 rounded"
        >
          <option value="">Sort By Price</option>
          <option value="low">
            Price Low → High
          </option>
          <option value="high">
            Price High → Low
          </option>
        </select>
      </div>

      <FoodList foods={filteredFoods} />
    </div>
  );
}