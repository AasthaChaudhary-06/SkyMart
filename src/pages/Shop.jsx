import axios from "axios";
import React, { useContext, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import { MyContext } from "../context/MyContext";
import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
// import { use } from "react";

const Shop = () => {
  const { shop, setShop, cartData } = useContext(MyContext);
  const [searchData, setSearchData] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [categoryData, setCategoryData] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  const productCard = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setShop(response.data);
      setFilteredData(response.data);
      console.log("Products fetched successfully:", response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };
  // const filterCategory = () => {
  //   let result = filteredData.filter((elem) => {
  //     return elem.category.toLowerCase() === categoryData.toLowerCase();
  //   });
  //   setFilteredData(result);
  // };

  useEffect(() => {
    productCard();
  }, []);

  useEffect(() => {
    let result = [...shop];
  
    // Category Filter
    if (categoryData !== "all") {
      result = result.filter(
        (item) =>
          item.category.toLowerCase() === categoryData.toLowerCase()
      );
    }
  
    // Search Filter
    if (searchData.trim() !== "") {
      result = result.filter((item) =>
        item.title.toLowerCase().includes(searchData.toLowerCase())
      );
    }
  
    // Sorting
    switch (sortBy) {
      case "lowToHigh":
        result.sort((a, b) => a.price - b.price);
        break;
  
      case "highToLow":
        result.sort((a, b) => b.price - a.price);
        break;
  
      case "rating":
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
  
      case "name":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
  
      default:
        break;
    }
  
    setFilteredData(result);
  }, [shop, searchData, categoryData, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-gray-900 dark:text-white transition-colors duration-300">
      <section className="bg-linear-to-r from-blue-600 via-indigo-600 to-cyan-500 rounded-3xl p-8 text-white">
        {/* Top */}

        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">All Products</h1>

            <p className="mt-2 text-gray-600 dark:text-gray-300 text-lg">
              Discover premium products across every category.
            </p>

            <div className="inline-flex mt-5 bg-white dark:bg-slate-800 text-gray-900 dark:text-white backdrop-blur px-4 py-2 rounded-full shadow">
              📦{" "}
              <span className="ml-2 font-semibold">
                {shop.length} Products Found
              </span>
            </div>
          </div>

          <button className="bg-white dark:bg-slate-700 text-blue-700 dark:text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
            Explore Collection
          </button>
        </div>

        {/* Filters */}

        <div className="mt-10 grid bg-white dark:bg-slate-800 p-4 rounded-xl shadow lg:grid-cols-3 gap-5">
          {/* Search */}

          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
              size={20}
            />

            <input
              
              value={searchData}
              onChange={(e) => setSearchData(e.target.value)}
              type="text"
              placeholder="Search products..."
              className="w-full bg-white dark:bg-slate-700 rounded-xl pl-12 pr-4 py-4 text-gray-700 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-400 outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>

          {/* Category */}

          <div className="relative">
            <select
               value={categoryData}
  onChange={(e) => setCategoryData(e.target.value)}
  className="appearance-none w-full bg-white dark:bg-slate-700 rounded-xl px-5 py-4 text-gray-700 dark:text-white outline-none cursor-pointer focus:ring-2 focus:ring-blue-300"
            >
              <option value="all"> All Categories</option>
              <option value="electronics"> Electronics</option>
              <option value="jewelery"> Jewelery</option>
              <option value="men's clothing"> Men's Clothing</option>
              <option value="women's clothing"> Women's Clothing</option>
            </select>

            <ChevronDown
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-300 pointer-events-none"
              size={20}
            />
          </div>

          {/* Sort */}

          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none w-full bg-white dark:bg-slate-700 rounded-xl px-5 py-4 text-gray-700 dark:text-white outline-none cursor-pointer focus:ring-2 focus:ring-blue-300"
            >
              <option value="default">Sort By</option>
              <option value="lowToHigh">Price: Low to High</option>
              <option value="highToLow">Price: High to Low</option>
              <option value="rating">Highest Rating</option>
              <option value="name">A - Z</option>
            </select>
          
            <SlidersHorizontal
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-300 pointer-events-none"
              size={20}
            />
          </div>

        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 bg-gray-100 dark:bg-slate-900">
        {filteredData.map((elem) => {
          const isInCart = cartData.find((item) => item.id === elem.id);
          return (
            <ProductCard key={elem.id} product={elem} isInCart={isInCart} />
          );
        })}
      </div>

      <footer className="bg-slate-900 dark:bg-black text-gray-300 mt-28 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid lg:grid-cols-4 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-white">SkyMart</h2>

              <p className="mt-5 leading-7">
                Next-generation shopping platform focused on speed, transparency
                and customer satisfaction.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-5">Company</h3>

              <ul className="space-y-3">
                <li className="hover:text-white cursor-pointer">About</li>
                <li className="hover:text-white cursor-pointer">Careers</li>
                <li className="hover:text-white cursor-pointer">Blog</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-5">Support</h3>

              <ul className="space-y-3">
                <li className="hover:text-white cursor-pointer">Help Center</li>
                <li className="hover:text-white cursor-pointer">Contact</li>
                <li className="hover:text-white cursor-pointer">FAQs</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-5">Follow Us</h3>

              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-blue-600 transition">
                  📘
                </div>

                <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-pink-600 transition">
                  📷
                </div>

                <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center cursor-pointer hover:bg-sky-500 transition">
                  🐦
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-700 mt-14 pt-8 flex flex-col md:flex-row justify-between">
            <p> SkyMart • Built with React + Tailwindcss</p>

            <p className="mt-4 md:mt-0">Made with ❤️ for online shoppers</p>
          </div>
        </div>
      </footer>
      
    </div>
  );
};

export default Shop;
