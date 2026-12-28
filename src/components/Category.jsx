
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useProducts } from "../context/ProductContext";

const categoryImages = {
  Fashion:
    "https://images.unsplash.com/photo-1445205170230-053b83016050?w=700",
  Electronics:
    "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=700",
  Footwear:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
  Accessories:
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
};

function Category() {
  const navigate = useNavigate();
  const { products } = useProducts();

  const categories = useMemo(() => {
    return [...new Set(products.map((product) => product.category).filter(Boolean))];
  }, [products]);

  return (
    <section className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-semibold uppercase tracking-widest text-orange-500">
              Shop By Category
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Explore Our Collections
            </h2>
            <p className="mt-3 text-gray-500">
              Find something you'll love in every collection.
            </p>
          </div>

          <button
            onClick={() => navigate("/categories")}
            className="font-semibold text-orange-500 hover:text-orange-600"
          >
            View All Categories →
          </button>
        </div>

        {categories.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
            {categories.map((category) => {
              const categoryProduct = products.find(
                (product) => product.category === category
              );

              const image =
                categoryImages[category] || categoryProduct?.image;

              const count = products.filter(
                (product) => product.category === category
              ).length;

              return (
                <button
                  key={category}
                  onClick={() =>
                    navigate(`/shop?category=${encodeURIComponent(category)}`)
                  }
                  className="group relative h-64 overflow-hidden rounded-2xl bg-gray-100 text-left sm:h-80"
                >
                  {image && (
                    <img
                      src={image}
                      alt={category}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                    <div>
                      <h3 className="text-xl font-bold sm:text-2xl">
                        {category}
                      </h3>
                      <p className="mt-1 text-sm text-gray-200">
                        {count} Products
                      </p>
                    </div>

                    <span className="rounded-full bg-white p-3 text-black transition group-hover:bg-orange-500 group-hover:text-white">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <p className="rounded-2xl bg-gray-50 py-16 text-center text-gray-500">
            No categories available yet.
          </p>
        )}
      </div>
    </section>
  );
}

export default Category;
