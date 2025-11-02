"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import PropTypes from "prop-types";

export default function ProductCard({ title, description, image, price, rating, status }) {
  const statusStyles = {
    "in-stock": "bg-green-500",
    sale: "bg-yellow-500",
    "out-of-stock": "bg-red-500",
  };

  return (
     <motion.article
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="max-w-sm w-full bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-200 mx-auto hover:scale-105 transform"
      aria-labelledby={`product-${title}`}
      role="group"
    >
      <figure className="relative w-full h-48">
        <Image
          src={image}
          alt={title}
          fill
          style={{ objectFit: "cover" }}
          sizes="(max-width: 640px) 100vw, 400px"
          priority={false}
        />
        {status && (
          <span className={`absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded ${
            status === 'sale'
              ? 'bg-red-500 text-white'
              : status === 'out-of-stock'
              ? 'bg-gray-300 text-gray-800'
              : 'bg-green-500 text-white'
          }`}>
            {status === "sale" ? "Sale" : status === "out-of-stock" ? "Out of stock" : "In stock"}
          </span>
        )}
      </figure>

      <div className="p-4 flex flex-col gap-3">
        <h3 id={`product-${title}`} className="text-center font-semibold text-lg dark:text-white">
          {title}
        </h3>
        <p className="text-center text-sm text-gray-600 dark:text-gray-300">{description}</p>

        <div className="flex items-center justify-between mt-2 dark:text-white">
          <div className="text-lg font-medium">{price ? `₹${price}` : null}</div>
          {rating !== undefined && (
            <div className="text-sm text-yellow-600 dark:text-yellow-400" aria-label={`Rated ${rating} out of 5`}>
              ★ {rating}
            </div>
          )}
        </div>

        <button
          
          className={`mt-3 w-full py-2 rounded-md font-medium ${
            status === "out-of-stock"
              ? "bg-gray-300 text-gray-700 cursor-not-allowed"
              : "bg-indigo-600 text-white hover:bg-indigo-700"
          }`}
          aria-disabled={status === "out-of-stock"}
        >
          {status === "out-of-stock" ? "Unavailable" : "Add to Cart"}
        </button>
      </div>
      </motion.article>
  );
}

ProductCard.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  image: PropTypes.string.isRequired,
  price: PropTypes.number.isRequired,
  rating: PropTypes.number.isRequired,
  status: PropTypes.string.isRequired,
};
