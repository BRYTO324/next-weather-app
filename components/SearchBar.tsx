"use client"; // 🔹 This makes the component interactive (client-side)

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [city, setCity] = useState("");
  const router = useRouter();

  // 🔹 Handle form submit AND fetch weather
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent page refresh
    if (!city) return; // Stop if input is empty

    try {
      // Fetch data from our Next.js API route
      const res = await fetch(`/api/weather?city=${city}`);
      const data = await res.json();
      console.log(data); // For now, just log the data

      // After fetching, navigate to dynamic city page
      router.push(`/city/${city}`);
    } catch (err) {
      console.error("Failed to fetch weather", err);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center gap-2 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-md"
    >
      {/* Input field */}
      <input
        type="text"
        placeholder="Enter city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600
                   focus:outline-none focus:ring-2 focus:ring-blue-500 
                   bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      />

      {/* Search button */}
      <button
        type="submit"
        className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg
                   hover:bg-blue-700 transition-colors"
      >
        Search
      </button>
    </form>
  );
}
