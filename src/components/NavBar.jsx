import { ShoppingCart, User, LogIn, LogOut } from "lucide-react";
import { useContext } from "react";
import { Link } from "react-router";
import { MyContext } from "../context/MyContext";
import { toast } from "react-toastify";
import { useTheme } from "../context/ThemeContext";

export default function Navbar({ isLoggedIn = false }) {
  const { cartData, currentLogin, setCurrentLogin } = useContext(MyContext);
  const { darkMode, toggleTheme } = useTheme();

  const username = currentLogin?.data?.name || "User";

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-slate-900 shadow transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Left */}
        <div  className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
            S
          </div>
          <span className="text-2xl font-bold text-blue-600 dark:text-white">
            SkyMart
          </span>
        </div>

        {/* Center */}
        <div className=" md:flex items-center gap-10">
          <Link
            to="/base"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600 font-medium transition"
          >
            Home
          </Link>

          <Link
            to="/base/shop"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600 font-medium transition"
          >
            Shop
          </Link>

          <Link
            to="/base/about"
            className="text-gray-700 dark:text-gray-200 hover:text-blue-600 font-medium transition"
          >
            About
          </Link>
        </div>

        {/* Right */}
        <div className="flex items-center gap-5">
          {/* Cart */}

          {/* <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded bg-gray-200 dark:bg-slate-700 text-black dark:text-white transition"
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button> */}

          <Link
            to="/cart"
            className="relative text-gray-700 dark:text-gray-200 hover:text-blue-600 transition"
          >
            <ShoppingCart size={24} />

            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartData.length}
            </span>
          </Link>

          {/* Username */}
          {isLoggedIn && (
            <div className="hidden sm:flex items-center gap-2">
              <User size={20} />
              <span className="font-medium text-gray-700 dark:text-white">
                {username}
              </span>
            </div>
          )}

          {/* Login / Logout */}
          {isLoggedIn ? (
            <button onClick={()=>{
              setCurrentLogin({});
toast.success("Logout Successfully")
            }} className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition">
              <LogOut size={18} />
              Logout
            </button>
          ) : (
            <Link onClick={()=>{
toast.error("Logout Successfully")
            }}
              to="/login"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              <LogIn size={18} />
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}