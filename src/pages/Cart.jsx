import React, { useContext } from "react";
import { MyContext } from "../context/MyContext";
import { Minus, Plus, Trash2 } from "lucide-react";

const Cart = () => {
  const {
    cartData,
    // setCartData,
    decreaseQuantity,
    increaseQuantity,
    removeItem,
  } = useContext(MyContext);
  const total = cartData.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const handleIncreaseQuantity = (id) => {
    increaseQuantity(id);
  };
  console.log(cartData);

  const handleDecreaseQuantity = (item) => {
    if (item.quantity > 1) {
      decreaseQuantity(item.id);
    } else {
      alert(
        "Quantity cannot be less than 1. Please remove the item from the cart."
      );
    }
  };

  const remove = (id) => {
    if (cartData.quantity > 1) {
      alert(
        "Please decrease the quantity to 1 before removing the item."
      );
    } else {
      removeItem(id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-slate-950 p-6 transition-colors duration-300">
      <h1 className="text-3xl font-bold mb-6">🛒 Shopping Cart</h1>

      {cartData.length === 0 ? (
        <div className="flex items-center justify-center h-[60vh]">
          <h2 className="text-2xl font-semibold text-gray-500 dark:text-gray-300">
            Your Cart is Empty
          </h2>
        </div>
      ) : (
        <>
          <div className="space-y-5 grid grid-cols-3 gap-4">
            {cartData.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-md p-4 flex flex-col md:flex-row gap-5 hover:shadow-lg transition"
              >
                {/* Product Image */}
                <div className="w-full md:w-40 h-40 bg-gray-100 dark:bg-slate-700 rounded-lg flex justify-center items-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-32 object-contain"
                  />
                </div>

                {/* Product Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-2">
                      {item.title}
                    </h2>

                    <p className="text-sm text-gray-500 dark:text-gray-300 mt-1">
                      {item.category}
                    </p>

                    <p className="text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between mt-4">
                    <div>
                      <p className="text-2xl font-bold text-green-600">
                        ${item.price}
                      </p>

                      <p className="text-yellow-500">
                        ⭐ {item.rating?.rate} ({item.rating?.count} reviews)
                      </p>
                    </div>

                    <div className="flex items-center gap-3 mt-3 md:mt-0">
                      <div className="flex flex-col products-end gap-4">
                        <h3 className="text-2xl font-bold text-green-600">
                          ${cartData.price}
                        </h3>

                        {/* Quantity */}
                        <div className="flex items-center gap-3 bg-gray-100 dark:bg-slate-700 px-4 py-2 rounded-lg">
                          <button
                            onClick={() => handleDecreaseQuantity(item)}
                            className="p-1 rounded hover:bg-gray-300 dark:hover:bg-slate-600"
                          >
                            <Minus size={18} />
                          </button>
                        
                          <span className="font-semibold text-gray-900 dark:text-white">
                            {item.quantity}
                          </span>
                        
                          <button
                            onClick={() => handleIncreaseQuantity(item.id)}
                            className="p-1 rounded hover:bg-gray-300 dark:hover:bg-slate-600"
                          >
                            <Plus size={18} />
                          </button>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => remove(item.id)}
                          className="flex products-center gap-2 rounded-lg bg-red-500 px-3 py-2 text-white transition hover:bg-red-600"
                        >
                          <Trash2 size={18} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="mt-8 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md flex justify-between items-center">
            <h2 className="ttext-2xl font-bold text-gray-900 dark:text-white">
              Total: ${total.toFixed(2)}</h2>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold">
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
