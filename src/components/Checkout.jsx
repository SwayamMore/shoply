
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ShoppingBag, Truck, ShieldCheck } from "lucide-react";

function Checkout() {
  const navigate = useNavigate();

  const { cartItems, cartTotal, clearCart } = useCart();

  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const shipping = cartTotal >= 3000 ? 0 : 99;
  const grandTotal = cartTotal + shipping;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneRegex = /^[6-9]\d{9}$/;
    const pincodeRegex = /^\d{6}$/;

    if (!phoneRegex.test(formData.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!pincodeRegex.test(formData.pincode)) {
      alert("Please enter a valid 6-digit PIN code.");
      return;
    }

    const newOrder = {
      id: "SHOPLY-" + Date.now(),
      customer: formData,
      products: cartItems,
      subtotal: cartTotal,
      shipping,
      total: grandTotal,
      paymentMethod,
      date: new Date().toLocaleString(),
      status: "Order Placed",
    };

    // Get existing orders
    const existingOrders = JSON.parse(
      localStorage.getItem("shoplyOrders") || "[]"
    );

    // Add new order to order history
    const updatedOrders = [newOrder, ...existingOrders];

    localStorage.setItem(
      "shoplyOrders",
      JSON.stringify(updatedOrders)
    );

    // Keep latest order for Order Success page
    localStorage.setItem(
      "shoplyOrder",
      JSON.stringify(newOrder)
    );

    console.log("New order placed:", newOrder);

    clearCart();

    navigate("/order-success");
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5">
        <ShoppingBag size={65} className="text-gray-300 mb-5" />

        <h2 className="text-3xl font-bold">
          Your cart is empty
        </h2>

        <p className="text-gray-500 mt-3">
          Add some products before proceeding to checkout.
        </p>

        <Link
          to="/shop"
          className="mt-7 bg-black text-white px-8 py-3 rounded-xl hover:bg-orange-500 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-5">
      <div className="max-w-7xl mx-auto">

        <div className="mb-10">
          <p className="text-orange-500 font-semibold">
            SHOPLY CHECKOUT
          </p>

          <h1 className="text-4xl font-black mt-2">
            Complete Your Order
          </h1>

          <p className="text-gray-500 mt-2">
            Enter your delivery details to place your order.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Delivery Information */}
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 md:p-8 shadow-sm">

              <div className="flex items-center gap-3 mb-7">
                <Truck className="text-orange-500" size={25} />

                <h2 className="text-2xl font-bold">
                  Delivery Information
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="block font-semibold mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    Mobile Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    PIN Code
                  </label>

                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="6-digit PIN code"
                    maxLength={6}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block font-semibold mb-2">
                    Full Address
                  </label>

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House number, street, area..."
                    rows={3}
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    City
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter city"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold mb-2">
                    State
                  </label>

                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Enter state"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div className="mt-10">
                <h2 className="text-2xl font-bold mb-5">
                  Payment Method
                </h2>

                <label className="flex items-center gap-3 border border-orange-500 bg-orange-50 p-5 rounded-xl cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="Cash on Delivery"
                    checked={paymentMethod === "Cash on Delivery"}
                    onChange={(e) =>
                      setPaymentMethod(e.target.value)
                    }
                  />

                  <div>
                    <p className="font-bold">
                      Cash on Delivery
                    </p>

                    <p className="text-sm text-gray-500">
                      Pay when your order arrives.
                    </p>
                  </div>
                </label>
              </div>

              <div className="mt-8 flex items-center gap-2 text-sm text-gray-500">
                <ShieldCheck size={20} className="text-green-600" />

                <span>Your order details are saved in this demo.</span>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-sm h-fit">

              <h2 className="text-2xl font-bold mb-6">
                Order Summary
              </h2>

              <div className="space-y-5 mb-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold truncate">
                        {item.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <p className="font-bold">
                      ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-5 space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>

                  <span>
                    ₹{cartTotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>

                  <span>
                    {shipping === 0
                      ? "FREE"
                      : `₹${shipping}`}
                  </span>
                </div>

                <div className="border-t pt-4 flex justify-between text-xl font-black">
                  <span>Total</span>

                  <span>
                    ₹{grandTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-7 bg-black text-white py-4 rounded-xl font-bold hover:bg-orange-500 transition"
              >
                Place Order
              </button>

              <p className="text-center text-xs text-gray-400 mt-4">
                By placing your order, you agree to our terms.
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
