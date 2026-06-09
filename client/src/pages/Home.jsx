import { useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FeaturedProducts from "../components/FeaturedProducts";
import Cart from "../components/Cart";
import ChatWidget from "../components/ChatWidget";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Navbar />

      <Hero />

      {/* Search */}
      <div className="bg-black px-6 py-6">
        <div className="max-w-4xl mx-auto">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full p-4 rounded-xl bg-slate-900 text-white border border-cyan-500 outline-none"
          />
        </div>
      </div>

      <Categories />

      <FeaturedProducts searchTerm={searchTerm} />

      <Cart />

      <ChatWidget />
    </>
  );
}