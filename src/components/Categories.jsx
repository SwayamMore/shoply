
import { useNavigate } from "react-router-dom";
import { ArrowUpRight, ShoppingBag } from "lucide-react";

import products from "../data/products";

const categoryImages = {
  Fashion:
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
  Electronics:
    "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800",
  Footwear:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
  Accessories:
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800",
};

function Categories() {
  const navigate = useNavigate();

  const categories = [...new Set(products.map((p) => p.category))];

  const handleCategory = (category) => {
    navigate(`/shop?category=${encodeURIComponent(category)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <p className="text-orange-500 uppercase tracking-widest font-bold text-sm">
            Explore SHOPLY
          </p>
          <h1 className="text-4xl md:text-6xl font-black mt-4">
            Shop By Category<span className="text-orange-500">.</span>
          </h1>
          <p className="text-gray-400 mt-4 max-w-xl">
            Discover collections made for your lifestyle.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
          {categories.map((category) => {
            const count = products.filter(
              (product) => product.category === category
            ).length;

            return (
              <button
                key={category}
                onClick={() => handleCategory(category)}
                className="group relative h-72 md:h-96 rounded-3xl overflow-hidden text-left"
              >
                <img
                  src={
                    categoryImages[category] ||
                    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
                  }
                  alt={category}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                <div className="absolute bottom-7 left-7 right-7 text-white flex items-end justify-between">
                  <div>
                    <p className="text-orange-400 text-sm font-bold uppercase tracking-widest">
                      {count} Products
                    </p>
                    <h2 className="text-3xl md:text-4xl font-black mt-2">
                      {category}
                    </h2>
                    <p className="text-gray-300 mt-2 text-sm">
                      Explore Collection
                    </p>
                  </div>

                  <span className="bg-white text-black p-4 rounded-full group-hover:bg-orange-500 group-hover:text-white transition">
                    <ArrowUpRight size={23} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl p-8 md:p-12 mt-12 flex flex-col md:flex-row items-center justify-between gap-6 border border-gray-100">
          <div>
            <div className="flex items-center gap-2 text-orange-500 font-bold">
              <ShoppingBag size={20} />
              SHOPLY COLLECTION
            </div>
            <h2 className="text-2xl md:text-3xl font-black mt-3">
              Find Something You Love.
            </h2>
            <p className="text-gray-500 mt-2">
              Explore our complete product collection.
            </p>
          </div>

          <button
            onClick={() => navigate("/shop")}
            className="bg-black text-white px-7 py-4 rounded-xl font-bold hover:bg-orange-500 transition"
          >
            View All Products
          </button>
        </div>
      </section>
    </div>
  );
}

export default Categories;
