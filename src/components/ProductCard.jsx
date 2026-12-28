
import {
  Heart,
  ShoppingCart,
  Star,
  ArrowUpRight,
} from "lucide-react";

import { useWishlist } from "../context/WishlistContext";

function ProductCard({ product, onAddToCart }) {
  const { toggleWishlist, isWishlisted } = useWishlist();

  const wishlisted = isWishlisted(product.id);

  const handleWishlist = (event) => {
    event.stopPropagation();
    toggleWishlist(product);
  };

  const handleAddToCart = (event) => {
    event.stopPropagation();
    onAddToCart(product);
  };

  const discount = Math.round(
    ((product.originalPrice - product.price) /
      product.originalPrice) * 100
  );

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 group hover:shadow-xl transition duration-300">

      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
        />

        {/* Badge */}
        <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-2 rounded-full">
          {product.badge}
        </span>

        {/* Discount */}
        <span className="absolute bottom-4 left-4 bg-black text-white text-xs font-bold px-3 py-2 rounded-full">
          {discount}% OFF
        </span>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className="absolute top-4 right-4 bg-white p-3 rounded-full shadow-md hover:scale-110 transition"
        >
          <Heart
            size={19}
            className={
              wishlisted
                ? "fill-red-500 text-red-500"
                : "text-gray-700"
            }
          />
        </button>

        {/* View Product */}
        <div className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-md">
          <ArrowUpRight size={19} />
        </div>
      </div>

      {/* Product Information */}
      <div className="p-5">
        <p className="text-orange-500 text-sm font-semibold">
          {product.category}
        </p>

        <h3 className="text-xl font-bold text-gray-900 mt-1">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-3">
          <Star
            size={17}
            className="fill-yellow-400 text-yellow-400"
          />

          <span className="font-bold text-sm">
            {product.rating}
          </span>

          <span className="text-gray-400 text-sm">
            ({product.reviews} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3 mt-4">
          <span className="text-xl font-black text-gray-900">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          <span className="text-sm text-gray-400 line-through">
            ₹{product.originalPrice.toLocaleString("en-IN")}
          </span>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="w-full mt-5 flex items-center justify-center gap-2 bg-black text-white py-3 rounded-xl font-bold hover:bg-orange-500 transition"
        >
          <ShoppingCart size={18} />
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
