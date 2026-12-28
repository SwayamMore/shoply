
import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";

import ProductCard from "./ProductCard";
import { useCart } from "../context/CartContext";
import { useProducts } from "../context/ProductContext";

function Shop() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const { addToCart } = useCart();
  const { products } = useProducts();

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const selectedCategory =
    searchParams.get("category") || "All Categories";

  const categories = [
    "All Categories",
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory !== "All Categories") {
      result = result.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (search.trim()) {
      result = result.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (minPrice !== "") {
      result = result.filter(
        (product) => product.price >= Number(minPrice)
      );
    }

    if (maxPrice !== "") {
      result = result.filter(
        (product) => product.price <= Number(maxPrice)
      );
    }

    if (sort === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [products, selectedCategory, search, minPrice, maxPrice, sort]);

  const handleCategoryChange = (category) => {
    if (category === "All Categories") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const clearFilters = () => {
    setSearch("");
    setMinPrice("");
    setMaxPrice("");
    setSort("featured");
    setSearchParams({});
  };

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Header */}
      <section className="bg-gray-900 text-white py-16 px-5">
        <div className="max-w-7xl mx-auto">
          <p className="text-orange-400 font-semibold mb-3">
            SHOP THE COLLECTION
          </p>
          <h1 className="text-4xl md:text-5xl font-extrabold">
            Find Your Perfect Style.
          </h1>
          <p className="text-gray-300 mt-4 max-w-xl">
            Explore our collection of quality products at amazing prices.
          </p>
        </div>
      </section>

      {/* Shop Content */}
      <section className="max-w-7xl mx-auto px-5 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <SlidersHorizontal size={20} />
                <h2 className="text-xl font-bold">Filters</h2>
              </div>

              {/* Categories */}
              <div className="mb-7">
                <h3 className="font-bold mb-4">Categories</h3>

                <div className="space-y-3">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => handleCategoryChange(category)}
                      className={`block w-full text-left text-sm transition ${
                        selectedCategory === category
                          ? "text-orange-500 font-bold"
                          : "text-gray-600 hover:text-orange-500"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <h3 className="font-bold mb-4">Price Range</h3>

                <input
                  type="number"
                  min="0"
                  placeholder="Minimum price"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 mb-3 outline-none focus:ring-2 focus:ring-orange-400"
                />

                <input
                  type="number"
                  min="0"
                  placeholder="Maximum price"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <button
                onClick={clearFilters}
                className="mt-6 flex items-center gap-2 text-sm text-red-500 font-semibold"
              >
                <X size={16} />
                Clear Filters
              </button>
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            <div className="flex flex-col sm:flex-row justify-between gap-4 mb-7">
              <div>
                <h2 className="text-2xl font-bold">All Products</h2>
                <p className="text-gray-500 text-sm mt-1">
                  Showing {filteredProducts.length} products
                </p>
              </div>

              <div>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="border bg-white rounded-lg px-4 py-3 outline-none"
                >
                  <option value="featured">Featured</option>
                  <option value="low-high">Price: Low to High</option>
                  <option value="high-low">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onClick={() => navigate(`/product/${product.id}`)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 text-center">
                <h3 className="text-xl font-bold">No products found</h3>
                <p className="text-gray-500 mt-2">
                  Try changing your search or filters.
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-5 bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Shop;
