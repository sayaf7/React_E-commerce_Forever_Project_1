import React, { useState, useContext, useEffect } from "react";
import { shopContext } from "../Component/Context/ShopContext";
import { NavLink } from "react-router-dom";
import { FaSearch, FaTimes } from "react-icons/fa";

function Search() {
  const [active, setActive] = useState(false);
  const [query, setQuery] = useState("");

  const { products } = useContext(shopContext);

  const toggleSearch = () => {
    setActive(!active);
    if (active) setQuery("");
  };

  // 🔍 FILTER PRODUCTS
  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative flex flex-col items-center mt-10">

      {/* ================= SEARCH BAR ================= */}
      <div
        className={`relative flex items-center transition-all duration-500
        ${active ? "w-[450px] bg-black/50 rounded-full" : "w-[70px]"}`}
      >

        {/* INPUT */}
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={`absolute left-0 top-0 h-[50px] w-full pl-20 pr-16 bg-transparent text-white outline-none
          transition-all duration-300
          ${active ? "opacity-100 translate-y-2" : "opacity-0 translate-y-10"}`}
        />

        {/* SEARCH ICON BUTTON */}
        <button
          onClick={toggleSearch}
          className={`relative z-10 flex items-center justify-center bg-white text-black
          transition-all duration-300
          ${active ? "w-[50px] h-[50px] m-2 rounded-full" : "w-[70px] h-[70px] rounded-md"}`}
        >
          <FaSearch />
        </button>

        {/* CLOSE ICON */}
        {active && (
          <button
            onClick={toggleSearch}
            className="absolute right-[-50px] top-6 text-red-500 text-xl"
          >
            <FaTimes />
          </button>
        )}
      </div>

      {/* ================= COLLECTION GRID ================= */}
      <div className="mt-10 w-full px-5 lg:px-20">

        {/* TITLE */}
        <h2 className="text-2xl font-semibold mb-6">
          {query ? "SEARCH RESULTS" : "ALL COLLECTION"}
        </h2>

        {/* PRODUCTS GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">

          {/* 🔥 SHOW FULL COLLECTION FIRST */}
          {(query ? filteredProducts : products).map((item, i) => (
            <NavLink key={i} to={`/product/${item._id || i}`}>

              <div className="border p-2 rounded hover:shadow-lg transition">

                <img
                  src={item.image?.[0] || item.image}
                  alt={item.name}
                  className="w-full h-[350px] object-cover"
                />

                <p className="mt-2 font-medium">
                  {item.name}
                </p>

                <p className="text-gray-600">
                  ₹{item.price}
                </p>

              </div>

            </NavLink>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Search;