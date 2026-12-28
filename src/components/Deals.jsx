
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Tag } from "lucide-react";
import ProductCard from "./ProductCard";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductContext";

function Deals() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { products } = useProducts();

  const dealProducts = useMemo(() => {
    return products.filter(
      (product) =>
        Number(product.originalPrice) > Number(product.price)
    );
  }, [products]);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gray-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-500/20 px-4 py-2 text-sm font-semibold text-orange-400">
              <Tag size={16} />
              LIMITED TIME OFFERS
            </span>

            <h1 className="text-4xl font-extrabold leading-tight sm:text-6xl">
              Amazing Deals.
              <span className="block text-orange-500">
                Incredible Savings.
              </span>
            </h1>

            <p className="mt-5 text-lg leading-8 text-gray-400">
              Discover exclusive offers and enjoy amazing products
              at prices you'll love.
            </p>

            <button
              onClick={() => navigate("/shop")}
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-orange-500 px-7 py-4 font-bold text-white transition hover:bg-orange-600"
            >
              Explore All Products
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-semibold uppercase tracking-widest text-orange-500">
              Special Offers
            </p>

            <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Today's Best Deals
            </h2>

            <p className="mt-3 text-gray-500">
              Handpicked products at special prices.
            </p>
          </div>

          <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-600">
            {dealProducts.length} Deals Available
          </span>
        </div>

        {dealProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {dealProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() => addToCart(product)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-20 text-center">
            <Tag size={45} className="mx-auto text-gray-300" />

            <h3 className="mt-5 text-xl font-bold text-gray-900">
              No Deals Available
            </h3>

            <p className="mt-2 text-gray-500">
              There are no discounted products right now.
            </p>

            <button
              onClick={() => navigate("/shop")}
              className="mt-6 rounded-xl bg-black px-6 py-3 font-semibold text-white hover:bg-orange-500"
            >
              Explore Shop
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default Deals;
