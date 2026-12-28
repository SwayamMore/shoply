
import { Heart, ShoppingCart, Trash2, ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (product) => {
    addToCart(product);
    console.log("Added from wishlist:", product);
  };

  return (
    <section className="min-h-screen bg-gray-50 py-14">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-orange-500 font-bold uppercase tracking-widest text-sm">
            Your Favourite Collection
          </p>

          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mt-3">
            My Wishlist<span className="text-orange-500">.</span>
          </h1>

          <p className="text-gray-500 mt-3">
            {wishlistItems.length} products saved for later.
          </p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
            <Heart
              size={60}
              className="mx-auto text-gray-300 mb-5"
            />

            <h2 className="text-2xl font-bold text-gray-900">
              Your wishlist is empty
            </h2>

            <p className="text-gray-500 mt-2 mb-6">
              Save your favourite products and find them here.
            </p>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-500 transition"
            >
              <ArrowLeft size={18} />
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {wishlistItems.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl overflow-hidden shadow-sm group"
              >
                {/* Image */}
                <div
                  onClick={() => navigate(`/product/${product.id}`)}
                  className="relative cursor-pointer overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
                  />

                  <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-2 rounded-full">
                    {product.badge}
                  </span>
                </div>

                {/* Details */}
                <div className="p-5">
                  <p className="text-orange-500 text-sm font-semibold">
                    {product.category}
                  </p>

                  <h3
                    onClick={() => navigate(`/product/${product.id}`)}
                    className="text-xl font-bold mt-1 cursor-pointer hover:text-orange-500"
                  >
                    {product.name}
                  </h3>

                  <div className="flex items-center gap-3 mt-3">
                    <span className="text-xl font-black">
                      ₹{product.price.toLocaleString("en-IN")}
                    </span>

                    <span className="text-gray-400 line-through text-sm">
                      ₹{product.originalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 flex items-center justify-center gap-2 bg-black text-white py-3 rounded-xl font-bold hover:bg-orange-500 transition"
                    >
                      <ShoppingCart size={17} />
                      Add to Cart
                    </button>

                    <button
                      onClick={() => removeFromWishlist(product.id)}
                      className="border border-gray-200 text-red-500 p-3 rounded-xl hover:bg-red-50 transition"
                      aria-label="Remove from wishlist"
                    >
                      <Trash2 size={19} />
                    </button>
                  </div>
                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}

export default Wishlist;
