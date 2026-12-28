
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Heart, ShoppingCart, Star, ArrowLeft, Minus, Plus } from "lucide-react";

import { useProducts } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { products } = useProducts();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const [quantity, setQuantity] = useState(1);

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-5">
        <h2 className="text-3xl font-bold">Product Not Found</h2>
        <p className="text-gray-500 mt-3">
          This product may have been removed from our store.
        </p>
        <button
          onClick={() => navigate("/shop")}
          className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const saved = isWishlisted(product.id);

  const discount = product.originalPrice > product.price
    ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) * 100
      )
    : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleWishlist = () => {
    toggleWishlist(product);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-5">
      <div className="max-w-7xl mx-auto">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-orange-500 mb-8"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl p-6 md:p-10 shadow-sm">

          {/* Product Image */}
          <div className="relative">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[350px] md:h-[550px] object-cover rounded-2xl"
            />

            {product.badge && (
              <span className="absolute top-5 left-5 bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full">
                {product.badge}
              </span>
            )}
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            <p className="text-orange-500 font-bold uppercase tracking-widest text-sm">
              {product.category}
            </p>

            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-3">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mt-5">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    fill={star <= Math.round(product.rating || 0) ? "currentColor" : "none"}
                  />
                ))}
              </div>

              <span className="text-gray-600 text-sm">
                {product.rating || 0} ({product.reviews || 0} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mt-7">
              <span className="text-3xl font-extrabold text-gray-900">
                ₹{Number(product.price).toLocaleString("en-IN")}
              </span>

              {product.originalPrice > product.price && (
                <>
                  <span className="text-lg text-gray-400 line-through">
                    ₹{Number(product.originalPrice).toLocaleString("en-IN")}
                  </span>

                  <span className="bg-green-100 text-green-700 text-sm font-bold px-3 py-1 rounded-full">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            <div className="border-t border-b py-6 mt-7">
              <h3 className="font-bold text-lg mb-3">
                Product Description
              </h3>

              <p className="text-gray-600 leading-7">
                Discover quality and style with {product.name}.
                Carefully selected to bring you a great shopping
                experience at an attractive price.
              </p>
            </div>

            {/* Quantity */}
            <div className="mt-7">
              <p className="font-bold mb-3">Quantity</p>

              <div className="flex items-center border rounded-xl w-fit">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="p-3 hover:bg-gray-100"
                  aria-label="Decrease quantity"
                >
                  <Minus size={18} />
                </button>

                <span className="px-5 font-bold">{quantity}</span>

                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="p-3 hover:bg-gray-100"
                  aria-label="Increase quantity"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              <button
                onClick={handleAddToCart}
                className="flex-1 flex justify-center items-center gap-2 bg-orange-500 text-white py-4 rounded-xl font-bold hover:bg-orange-600 transition"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>

              <button
                onClick={handleWishlist}
                className={`flex items-center justify-center gap-2 border-2 px-6 py-4 rounded-xl font-bold transition ${
                  saved
                    ? "border-red-500 text-red-500 bg-red-50"
                    : "border-gray-300 text-gray-700 hover:border-red-500 hover:text-red-500"
                }`}
              >
                <Heart size={20} fill={saved ? "currentColor" : "none"} />
                {saved ? "Saved" : "Wishlist"}
              </button>

            </div>

            <p className="text-sm text-gray-500 mt-6">
              Secure shopping experience • Easy returns • Quality products
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
