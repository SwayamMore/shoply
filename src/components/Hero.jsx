
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";

function Hero() {
  return (
    <section className="bg-[#f8f6f2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-12 lg:py-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div className="space-y-7">

            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
              <span className="text-xs font-semibold tracking-wider text-gray-600 uppercase">
                New Collection 2026
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 leading-[1.08] tracking-tight">
              Discover
              <br />
              Your Own
              <br />
              <span className="text-orange-500">Style.</span>
            </h1>

            <p className="text-gray-500 text-base sm:text-lg leading-8 max-w-md">
              Explore the latest trends, discover your unique style
              and shop your favorite products at amazing prices.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4">

              <button className="flex items-center gap-3 bg-black text-white px-7 py-4 rounded-full font-semibold hover:bg-orange-500 transition-all duration-300">
                Shop Now
                <ArrowRight size={19} />
              </button>

              <button className="flex items-center gap-3 border border-gray-300 text-gray-800 px-7 py-4 rounded-full font-semibold hover:bg-white transition">
                Explore More
                <ArrowUpRight size={19} />
              </button>

            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-6">

              <div>
                <h3 className="text-2xl font-bold text-gray-900">10K+</h3>
                <p className="text-sm text-gray-500">Happy Customers</p>
              </div>

              <div className="w-px h-10 bg-gray-300"></div>

              <div>
                <div className="flex items-center gap-1">
                  <Star size={16} className="fill-orange-400 text-orange-400" />
                  <h3 className="text-2xl font-bold text-gray-900">4.9</h3>
                </div>
                <p className="text-sm text-gray-500">Customer Rating</p>
              </div>

            </div>
          </div>

          {/* Right Image */}
          <div className="relative">

            <div className="relative rounded-[35px] overflow-hidden h-[420px] sm:h-[550px]">

                <img
                  src="src/assets/hero3.png"
                  alt="SHOPLY fashion collection"
                 className="w-full h-full object-cover rounded-[30px]"
                />

              <div className="absolute inset-0 bg-black/5"></div>

            </div>

            {/* Discount Badge */}
            <div className="absolute top-8 -left-4 sm:-left-8 bg-white rounded-2xl p-5 shadow-xl">
              <p className="text-xs text-gray-500 font-medium">
                Special Offer
              </p>
              <h3 className="text-3xl font-black text-orange-500">
                30% OFF
              </h3>
              <p className="text-xs text-gray-500">
                On selected styles
              </p>
            </div>

            {/* Bottom Card */}
            <div className="absolute bottom-6 -left-3 sm:-left-8 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-3">

              <div className="bg-orange-100 p-3 rounded-xl">
                <Star className="text-orange-500 fill-orange-500" size={22} />
              </div>

              <div>
                <h4 className="font-bold text-gray-900">
                  Premium Quality
                </h4>
                <p className="text-xs text-gray-500">
                  Style meets comfort
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
