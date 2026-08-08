import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router";

import axios from "axios";
import { Eye, Heart, Plus, ShoppingCart, Star } from "lucide-react";
import { MyContext } from "../context/MyContext";
import NavBar from "../components/NavBar";
import { set } from "react-hook-form";

const ProductDetails = () => {
  const {
    setCartData,
    singleProduct,
    setSingleProduct,
    isInCart,
    addToCart,
    shop,
  } = useContext(MyContext);

  const { id } = useParams();

  const singleProductData = async () => {
    const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
    setSingleProduct(res.data);
  };

  useEffect(() => {
    singleProductData();
  }, []);
  return (
    <div className="h-fit bg-gray-100 dark:bg-slate-900 py-10 px-4 flex flex-col gap-7">
      <NavBar />

      <div className="group grid grid-cols-2 bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
        {/* Image */}

        <div className="relative bg-gray-100 dark:bg-slate-700 h-72 overflow-hidden">
          <img
            src={singleProduct.image}
            alt={singleProduct.title}
            className="h-full w-full object-contain p-8 transition duration-500 group-hover:scale-110"
          />

          {/* Category */}

          <span className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-medium px-3 py-1 rounded-full capitalize">
            {singleProduct.category}
          </span>
        </div>

        {/* Content */}

        <div className="p-6">
          {/* Rating */}

          <div className="flex items-center gap-2">
            <div className="flex items-center bg-green-100 text-green-700 px-2 py-1 rounded-lg text-sm">
              <Star
                size={15}
                className="fill-yellow-400 text-yellow-400 mr-1"
              />

              {singleProduct.rating?.rate}
            </div>

            <span className="text-sm text-gray-500 dark:text-gray-300">
              ({singleProduct.rating?.count} Reviews)
            </span>
          </div>

          {/* Title */}

          <h2 className="mt-4 font-bold text-xl text-gray-800 dark:text-white line-clamp-2">
            {singleProduct.title}
          </h2>

          {/* Description */}

          <p className="mt-3 text-gray-500 dark:text-gray-300 text-sm leading-6 line-clamp-3">
            {singleProduct.description}
          </p>

          {/* Price */}

          <div className="flex items-center justify-between mt-6">
            <div>
              <p className="text-3xl font-bold text-blue-600">
                ${singleProduct.price}
              </p>

              <p className="text-sm text-gray-400 dark:text-gray-500 line-through">
                ${(singleProduct.price * 1.25).toFixed(2)}
              </p>
            </div>
          </div>
        </div>
      </div>
      <section className="mt-24">
        {/* Heading */}

        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold">Related Products</h2>

            <p className="text-gray-500 mt-2">More products you might like</p>
          </div>
        </div>

        {/* Products */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {shop.map(
            (product) => (
              console.log("product", product),
              (
                <div
                  key={product.id}
                  className="group group bg-white dark:bg-slate-800 rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  {/* Image */}

                  <div className="bg-slate-100 dark:bg-slate-700 h-52 flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-40 object-contain transition duration-300 group-hover:scale-110"
                    />
                  </div>

                  {/* Content */}

                  <div className="p-5">
                    <span className="inline-block bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full capitalize">
                      {product.category}
                    </span>

                    <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
                      {product.title}
                    </h3>

                    <div className="flex items-center gap-2 mt-3">
                      <Star
                        size={16}
                        className="fill-yellow-400 text-yellow-400"
                      />

                      <span className="text-sm font-medium">
                        {product.rating?.rate}
                      </span>

                      <span className="text-sm text-gray-400 dark:text-gray-500">
                        ({product.rating?.count})
                      </span>
                    </div>

                    <div className="flex items-center justify-between mt-6">
                      <h4 className="text-2xl font-bold text-blue-600">
                        ${product.price}
                      </h4>
                    </div>
                  </div>
                </div>
              )
            ),
          )}
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
