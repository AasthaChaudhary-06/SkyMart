import { Heart, ShoppingCart, Star, Eye, Minus, Plus } from "lucide-react";
import { useContext } from "react";
import { MyContext } from "../context/MyContext";
import { toast } from "react-toastify";
// import { set } from "react-hook-form";
import { useNavigate } from "react-router";


export default function ProductCard({ product, isInCart }) {
  const {
    setCartData,
    increaseQuantity,
    decreaseQuantity,
    isInWishlist,
    addToWishlist,
  } = useContext(MyContext);

  const navigate = useNavigate();
  const liked = isInWishlist(product.id);
  
 
 const addToCart = () => {
    setCartData((prev) => [...prev, { ...product, quantity: 1 }]);
    toast.success("Product added to cart");
  };

  const handleIncreaseQuantity = () => {
    increaseQuantity(product.id);
  };
  const handleDecreaseQuantity = () => {
    if (isInCart && isInCart.quantity > 1) {
      decreaseQuantity(product.id);
    } else {
      return alert(
        "Quantity cannot be less than 1. Please remove the item from the cart if you want to decrease it further.",
      );
    }
  };


  return (
    <div className="group bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-md dark:shadow-slate-950/50 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
      {/* Image */}

      <div className="relative bg-gray-100 dark:bg-slate-700 h-72 overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain p-8 transition duration-500 group-hover:scale-110"
        />

        {/* Category */}

       <span className="absolute top-4 left-4 bg-blue-600 dark:bg-blue-500 text-white text-xs font-medium px-3 py-1 rounded-full capitalize">
          {product.category}
        </span>

        {/* Wishlist */}

        <button
          onClick={() => addToWishlist(product)}
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-slate-800 shadow-md transition-all duration-300 hover:bg-red-500 hover:text-white"
        >
          <Heart
            className={
              liked
                ? "fill-red-500 text-red-500"
                : "text-gray-600 dark:text-gray-200"
            }
          />
        </button>

        {/* Quick View */}

        <button onClick={() => {
            navigate(`/details/${product.id}`);
        }} className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-gray-700 shadow-md transition-all duration-300 opacity-0 group-hover:opacity-100 hover:bg-blue-600 hover:text-white dark:bg-slate-800 dark:text-gray-200 dark:hover:bg-blue-600">
          <Eye size={18} />
        </button>
      </div>

      {/* Content */}

      <div className="p-6">
        {/* Rating */}

        <div className="flex items-center gap-2">
          <div className="flex items-center bg-green-100 text-green-700 px-2 py-1 rounded-lg text-sm">
            <Star size={15} className="fill-yellow-400 text-yellow-400 mr-1" />

            {product.rating.rate}
          </div>

          <span className="text-sm text-gray-500">
            ({product.rating.count} Reviews)
          </span>
        </div>

        {/* Title */}

        <h2 className="mt-4 font-bold text-xl text-gray-800 line-clamp-2">
          {product.title}
        </h2>

        {/* Description */}

        <p className="mt-3 text-gray-500 text-sm leading-6 line-clamp-3">
          {product.description}
        </p>

        {/* Price */}

        <div className="flex items-center justify-between mt-6">
          <div>
            <p className="text-3xl font-bold text-blue-600">${product.price}</p>

            <p className="text-sm text-gray-400 line-through">
              ${(product.price * 1.25).toFixed(2)}
            </p>
          </div>

          {isInCart ? (
            <div className="flex items-center w-fit rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              <button
                onClick={handleDecreaseQuantity}
                className="p-2 hover:bg-gray-100 transition"
              >
                <Minus size={18} />
              </button>

              <div className="px-3 py-3 text-lg font-semibold border-x border-gray-200">
                {isInCart.quantity}
              </div>

              <button
                onClick={handleIncreaseQuantity}
                className="p-2 hover:bg-gray-100 transition"
              >
                <Plus size={18} />
              </button>
            </div>
          ) : (
            <button
              onClick={addToCart}
              className="rounded-lg bg-blue-600 py-2 px-4 text-white transition hover:bg-blue-700"
            >
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
