import { motion } from "framer-motion";
import {
  ShoppingBag,
  ShoppingCart,
  Truck,
  Star,
  Package,
  Grid2X2,
  ArrowRight,
  Heart,
} from "lucide-react";
import { useContext } from "react";
import { useNavigate } from "react-router";
import { MyContext } from "../context/MyContext";

const stats = [
  {
    title: "Products Available",
    value: "20+",
    icon: Package,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Free Delivery",
    value: "₹999+",
    icon: Truck,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Cart Items",
    value: "0",
    icon: ShoppingCart,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Cart Value",
    value: "$0.00",
    icon: ShoppingBag,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Top Products",
    value: "5",
    icon: Star,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "Categories",
    value: "6",
    icon: Grid2X2,
    color: "bg-pink-100 text-pink-600",
  },
];

const categories = [
  { name: "Electronics", icon: "💻", items: 17 },
  { name: "Clothing", icon: "👕", items: 2 },
  { name: "Furniture", icon: "🪑", items: 3 },
  { name: "Home", icon: "🏠", items: 14 },
  { name: "Sports", icon: "🏀", items: 8 },
  { name: "Accessories", icon: "⌚", items: 6 },
];

const products = [
{
    "id": 21,
    "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
    "price": 109.95,
    "description": "Your perfect pack for everyday use and walks in the forest. Stash your laptop (up to 15 inches) in the padded sleeve, your everyday",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png",
    "rating": {
      "rate": 3.9,
      "count": 120
    }
  },
  {
    "id": 22,
    "title": "Mens Casual Premium Slim Fit T-Shirts ",
    "price": 22.3,
    "description": "Slim-fitting style, contrast raglan long sleeve, three-button henley placket, light weight & soft fabric for breathable and comfortable wearing. And Solid stitched shirts with round neck made for durability and a great fit for casual fashion wear and diehard baseball fans. The Henley style round neckline includes a three-button placket.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png",
    "rating": {
      "rate": 4.1,
      "count": 259
    }
  },
  {
    "id": 23,
    "title": "Mens Cotton Jacket",
    "price": 55.99,
    "description": "great outerwear jackets for Spring/Autumn/Winter, suitable for many occasions, such as working, hiking, camping, mountain/rock climbing, cycling, traveling or other outdoors. Good gift choice for you or your family member. A warm hearted love to Father, husband or son in this thanksgiving or Christmas Day.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_t.png",
    "rating": {
      "rate": 4.7,
      "count": 500
    }
  },
  {
    "id": 24,
    "title": "Mens Casual Slim Fit",
    "price": 15.99,
    "description": "The color could be slightly different between on the screen and in practice. / Please note that body builds vary by person, therefore, detailed size information should be reviewed below on the product description.",
    "category": "men's clothing",
    "image": "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_t.png",
    "rating": {
      "rate": 2.1,
      "count": 430
    }
  },
];

function ProductCard({ product }) {

    const { setCartData, cartData } = useContext(MyContext);
    const addCart = () => {
    setCartData((prev) => [...prev, { ...product, quantity: 1 }]);
    console.log("Product added to cart:", product);
    alert("Product added to cart");
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow hover:shadow-2xl transition group"
    >
      <div className="overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-56 w-full object-cover group-hover:scale-110 transition duration-500"
        />
      </div>

      <div className="p-5">
        <h3 className="font-bold text-lg line-clamp-1 text-gray-900 dark:text-white">{product.title}</h3>

        <div className="flex items-center mt-2">
          <Star className="fill-yellow-400 text-yellow-400" size={18} />
          <span className="ml-1 text-sm text-gray-500">4.9</span>
        </div>

        <div className="flex justify-between items-center mt-5">
          <span className="font-bold text-xl text-blue-600">
            {product.price}
          </span>

          <button onClick={addCart} className="bg-blue-600 text-white rounded-xl px-4 py-2 hover:bg-blue-700">
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-300">
      {/* HERO */}

      <motion.section
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto px-6 pt-10"
      >
        <div className="rounded-3xl bg-linear-to-r from-indigo-700 via-blue-600 to-cyan-500 p-12 text-white overflow-hidden relative">
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              repeat: Infinity,
              duration: 3,
            }}
            className="absolute right-20 top-12 text-8xl opacity-20"
          >
            🛒
          </motion.div>

          {/* <p className="text-lg">Good Afternoon 👋</p> */}

          <h1 className="text-5xl font-bold mt-4">
            Welcome back !
          </h1>

          <p className="mt-6 max-w-xl text-lg text-blue-100"> Shop smarter, discover more, and find everything you love — all in one place. </p>

          <div
            onClick={() => navigate("/base/shop")}
            className="flex gap-5 mt-10"
          >
            <button className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
              Shop Now
            </button>
          </div>
        </div>
      </motion.section>

      {/* STATS */}

      <section className="max-w-7xl mx-auto px-6 mt-12 grid lg:grid-cols-6 md:grid-cols-3 sm:grid-cols-2 gap-6">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <motion.div
              whileHover={{ y: -8 }}
              key={item.title}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow p-6"
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center ${item.color}`}
              >
                <Icon />
              </div>

              <h2 className="text-3xl font-bold mt-5">{item.value}</h2>

              <p className="text-gray-500 mt-1">{item.title}</p>
            </motion.div>
          );
        })}
      </section>

      {/* CATEGORIES */}

      <section className="max-w-7xl mx-auto px-6 mt-16">
        <div className="flex justify-between">
          <h2 className="text-3xl font-bold">Shop by Category</h2>

          <button
            onClick={() => navigate("/base/shop")}
            className="text-blue-600 dark:text-blue-400 flex items-center gap-2 hover:text-blue-700 dark:hover:text-blue-300 transition"
          >
            View All
            <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid lg:grid-cols-6 md:grid-cols-3 sm:grid-cols-2 gap-6 mt-8">
          {categories.map((cat) => (
            <motion.div
              whileHover={{ scale: 1.05 }}
              key={cat.name}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-md dark:shadow-slate-950/40 text-center cursor-pointer transition-colors"
            >
              <div className="text-5xl">{cat.icon}</div>

              <h3 className="font-bold mt-5 text-gray-900 dark:text-white">{cat.name}</h3>

              <p className="text-gray-500 dark:text-gray-300">{cat.items} items</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TOP PRODUCTS */}

      <section className="max-w-7xl mx-auto px-6 mt-20">
        <div className="flex justify-between">
          <h2 className="text-3xl font-bold">⭐ Top Rated</h2>

          <button
            onClick={() => navigate("/base/shop")}
            className="text-blue-600"
          >
            See All
          </button>
        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* FEATURES */}

      <section className="max-w-7xl mx-auto px-6 mt-20 mb-20">
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-md dark:shadow-slate-950/40 p-8 text-center transition-colors"
          >
            <Truck className="mx-auto text-green-600" size={40} />

            <h3 className="font-bold text-xl mt-4 text-gray-900 dark:text-white">Fast Delivery</h3>

            <p className="text-gray-500 dark:text-gray-300 mt-2">
              Same-day delivery on selected products.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-md dark:shadow-slate-950/40 p-8 text-center transition-colors"
          >
            <ShoppingBag className="mx-auto text-blue-600 dark:text-blue-400" size={40} />

            <h3 className="font-bold text-xl mt-4 text-gray-900 dark:text-white">Secure Payments</h3>

            <p className="text-gray-500 dark:text-gray-300 mt-2">100% encrypted checkout.</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-md dark:shadow-slate-950/40 p-8 text-center transition-colors"
          >
            <Heart className="mx-auto text-red-500 dark:text-red-400" size={40} />

            <h3 className="font-bold text-xl mt-4 text-gray-900 dark:text-white">Best Prices</h3>

            <p className="text-gray-500 dark:text-gray-300 mt-2">
              Price match guarantee on every order.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="bg-slate-900 dark:bg-black text-gray-300 py-10 text-center">
        <h2 className="text-3xl font-bold text-white">SkyMart</h2>

        <p className="mt-4">SkyMart • Built with React + Tailwind CSS</p>
      </footer>
    </div>
  );
}
