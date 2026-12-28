
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import ProductCard from "./ProductCard";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductContext";

function FeaturedProducts() {
  const navigate = useNavigate();
  const { products } = useProducts();
  const { addToCart } = useCart();

  const featuredProducts = products.slice(0, 4);

  return (
    <section className="bg-white py-20 px-5">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-wrap justify-between items-end gap-5 mb-10">
          <div>
            <p className="text-orange-500 font-bold tracking-widest text-sm mb-2">
              OUR COLLECTION
            </p>

            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900">
              Featured Products
            </h2>

            <p className="text-gray-500 mt-3">
              Discover products selected just for you.
            </p>
          </div>

          <button
            onClick={() => navigate("/shop")}
            className="flex items-center gap-2 font-semibold text-gray-900 hover:text-orange-500 transition"
          >
            View All Products
            <ArrowRight size={19} />
          </button>
        </div>

        {/* Product Grid */}
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                onClick={() => navigate(`/product/${product.id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-2xl">
            <h3 className="text-xl font-bold text-gray-800">
              No products available
            </h3>
            <p className="text-gray-500 mt-2">
              Please check back soon.
            </p>
            <button
              onClick={() => navigate("/shop")}
              className="mt-5 bg-orange-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600"
            >
              Explore Shop
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default FeaturedProducts;
