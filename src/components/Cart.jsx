
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ShieldCheck,
  Truck,
} from "lucide-react";

import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    cartCount,
    cartTotal,
    removeFromCart,
    updateQuantity,
  } = useCart();

  const navigate = useNavigate();

  const shipping = cartTotal >= 3000 ? 0 : 99;
  const grandTotal = cartTotal + shipping;

  const handleCheckout = () => {
    console.log("Proceeding to checkout:", cartItems);
    navigate("/checkout");
  };

  return (
    <section className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-5">

        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-500 mb-8"
        >
          <ArrowLeft size={18} />
          Continue Shopping
        </Link>

        <div className="mb-10">
          <p className="text-orange-500 font-bold uppercase tracking-widest text-sm">
            Your Selection
          </p>
          <h1 className="text-4xl font-black mt-2">
            Shopping Cart<span className="text-orange-500">.</span>
          </h1>
          <p className="text-gray-500 mt-2">
            {cartCount} items in your shopping bag
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-sm">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={35} className="text-gray-400" />
            </div>

            <h2 className="text-2xl font-black">Your cart is empty</h2>

            <p className="text-gray-500 mt-3">
              Looks like you haven't added anything yet.
            </p>

            <Link
              to="/shop"
              className="inline-block mt-7 bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-500 transition"
            >
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">

            {/* Cart Products */}
            <div className="lg:col-span-2 space-y-5">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-5 flex flex-col sm:flex-row gap-5 shadow-sm"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full sm:w-36 h-40 sm:h-36 object-cover rounded-xl"
                  />

                  <div className="flex-1">
                    <p className="text-orange-500 text-sm font-semibold">
                      {item.category}
                    </p>

                    <h3 className="text-xl font-black mt-1">
                      {item.name}
                    </h3>

                    <p className="text-lg font-bold mt-3">
                      ₹{item.price.toLocaleString("en-IN")}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 mt-5">
                      <div className="flex items-center border rounded-lg">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          className="p-2 disabled:opacity-30"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={16} />
                        </button>

                        <span className="px-4 font-bold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="p-2"
                          aria-label="Increase quantity"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="flex items-center gap-2 text-red-500 text-sm font-semibold hover:text-red-700"
                      >
                        <Trash2 size={17} />
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="sm:text-right">
                    <p className="text-xs text-gray-400">Item Total</p>
                    <p className="text-xl font-black mt-1">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div>
              <div className="bg-white rounded-2xl p-7 shadow-sm sticky top-28">
                <h2 className="text-2xl font-black mb-7">
                  Order Summary
                </h2>

                <div className="space-y-5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-bold">
                      ₹{cartTotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Shipping</span>
                    <span className="font-bold">
                      {shipping === 0 ? "FREE" : `₹${shipping}`}
                    </span>
                  </div>

                  <div className="border-t pt-5 flex justify-between text-lg">
                    <span className="font-black">Total</span>
                    <span className="font-black text-orange-500">
                      ₹{grandTotal.toLocaleString("en-IN")}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-black text-white py-4 rounded-xl font-bold mt-7 hover:bg-orange-500 transition"
                >
                  Proceed to Checkout
                </button>

                <div className="mt-6 space-y-3 text-xs text-gray-500">
                  <div className="flex items-center gap-2">
                    <Truck size={17} className="text-orange-500" />
                    Free shipping on orders above ₹3,000
                  </div>

                  <div className="flex items-center gap-2">
                    <ShieldCheck size={17} className="text-orange-500" />
                    Secure demo checkout
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </section>
  );
}

export default Cart;
