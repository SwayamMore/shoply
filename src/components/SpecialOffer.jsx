
import { useEffect, useState } from "react";
import { ArrowRight, Clock } from "lucide-react";

function SpecialOffer() {
  const [timeLeft, setTimeLeft] = useState(24 * 60 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const formatTime = (time) => String(time).padStart(2, "0");

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="relative bg-[#171717] rounded-[35px] overflow-hidden">

          {/* Background Decoration */}
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-orange-500/20 rounded-full blur-3xl"></div>

          <div className="relative grid grid-cols-1 lg:grid-cols-2 items-center">

            {/* Left Content */}
            <div className="p-8 sm:p-12 lg:p-16 text-white">

              <span className="inline-block bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest">
                Limited Time Offer
              </span>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mt-7">
                Big Style.
                <br />
                Bigger <span className="text-orange-500">Savings.</span>
              </h2>

              <p className="text-gray-400 mt-5 leading-7 max-w-md">
                Upgrade your lifestyle with exclusive deals.
                Discover your favorite products at unbeatable prices.
              </p>

              <div className="mt-7">
                <p className="text-sm text-gray-400 font-medium mb-2">
                  GET UP TO
                </p>

                <h3 className="text-6xl font-black text-orange-500">
                  50% OFF
                </h3>
              </div>

              {/* Countdown */}
              <div className="mt-8">
                <p className="flex items-center gap-2 text-sm text-gray-300 mb-4">
                  <Clock size={17} />
                  Offer ends in:
                </p>

                <div className="flex gap-3">

                  {[
                    { label: "Hours", value: hours },
                    { label: "Minutes", value: minutes },
                    { label: "Seconds", value: seconds },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="bg-white/10 border border-white/10 rounded-xl p-3 min-w-[75px] text-center"
                    >
                      <p className="text-2xl font-bold">
                        {formatTime(item.value)}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {item.label}
                      </p>
                    </div>
                  ))}

                </div>
              </div>

              <button
                onClick={() => console.log("Explore special offers")}
                className="mt-9 flex items-center gap-3 bg-orange-500 text-white px-7 py-4 rounded-full font-bold hover:bg-white hover:text-black transition duration-300"
              >
                Shop Offers
                <ArrowRight size={19} />
              </button>

            </div>

            {/* Right Image */}
            <div className="relative h-[350px] lg:h-[600px]">

              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
                alt="SHOPLY special shopping offers"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-[#171717]/30 to-transparent"></div>

              <div className="absolute bottom-8 right-8 bg-white rounded-2xl p-5 shadow-xl">
                <p className="text-xs text-gray-500 font-semibold">
                  SHOP MORE
                </p>
                <h3 className="text-2xl font-black text-gray-900">
                  SAVE MORE.
                </h3>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default SpecialOffer;
