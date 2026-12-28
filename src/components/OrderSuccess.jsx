
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CheckCircle,
  Package,
  Truck,
  MapPin,
  ShoppingBag,
  Clock,
} from "lucide-react";

const trackingSteps = [
  {
    title: "Order Placed",
    description: "Your order has been successfully received.",
    icon: CheckCircle,
  },
  {
    title: "Processing",
    description: "Your order is being prepared.",
    icon: Package,
  },
  {
    title: "Shipped",
    description: "Your package is on its way.",
    icon: Truck,
  },
  {
    title: "Delivered",
    description: "Your order has been delivered.",
    icon: MapPin,
  },
];

function OrderSuccess() {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem("shoplyOrder");

    if (savedOrder) {
      setOrder(JSON.parse(savedOrder));
    }
  }, []);

  if (!order) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5">
        <Package size={65} className="text-gray-300 mb-5" />

        <h2 className="text-3xl font-bold">
          No Order Found
        </h2>

        <p className="text-gray-500 mt-3">
          Place an order to see your order details here.
        </p>

        <Link
          to="/shop"
          className="mt-7 bg-black text-white px-7 py-3 rounded-xl hover:bg-orange-500 transition"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  const currentStep = trackingSteps.findIndex(
    (step) => step.title === order.status
  );

  const activeStep = currentStep === -1 ? 0 : currentStep;

  return (
    <div className="bg-gray-50 min-h-screen py-14 px-5">
      <div className="max-w-5xl mx-auto">

        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="inline-flex bg-green-100 p-5 rounded-full mb-5">
            <CheckCircle
              size={55}
              className="text-green-600"
            />
          </div>

          <h1 className="text-4xl md:text-5xl font-black">
            Order Confirmed!
          </h1>

          <p className="text-gray-500 mt-3">
            Thank you for shopping with SHOPLY.
          </p>

          <p className="text-sm text-gray-400 mt-2">
            Your order has been successfully placed.
          </p>
        </div>

        {/* Order Information */}
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 mb-8">
          <div className="flex flex-col md:flex-row justify-between gap-5 border-b pb-6">

            <div>
              <p className="text-sm text-gray-400">
                Order ID
              </p>

              <h2 className="text-xl font-black mt-1">
                {order.id}
              </h2>
            </div>

            <div>
              <p className="text-sm text-gray-400">
                Order Date
              </p>

              <p className="font-bold mt-1">
                {order.date}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-400">
                Order Status
              </p>

              <span className="inline-block mt-1 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold">
                {order.status}
              </span>
            </div>

          </div>

          {/* Tracking Timeline */}
          <div className="mt-8">
            <h2 className="text-2xl font-bold mb-8">
              Order Tracking
            </h2>

            <div className="space-y-7">
              {trackingSteps.map((step, index) => {
                const Icon = step.icon;
                const completed = index <= activeStep;

                return (
                  <div
                    key={step.title}
                    className="flex items-start gap-5 relative"
                  >
                    {index !== trackingSteps.length - 1 && (
                      <div
                        className={`absolute left-6 top-12 w-0.5 h-12 ${
                          index < activeStep
                            ? "bg-green-500"
                            : "bg-gray-200"
                        }`}
                      />
                    )}

                    <div
                      className={`w-12 h-12 shrink-0 rounded-full flex items-center justify-center ${
                        completed
                          ? "bg-green-100 text-green-600"
                          : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      <Icon size={22} />
                    </div>

                    <div className="pt-1">
                      <h3
                        className={`font-bold ${
                          completed
                            ? "text-gray-900"
                            : "text-gray-400"
                        }`}
                      >
                        {step.title}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {step.description}
                      </p>

                      {index === activeStep && (
                        <span className="inline-flex items-center gap-1 mt-2 text-xs text-green-600 font-bold">
                          <Clock size={13} />
                          Current Status
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Delivery Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="text-orange-500" />

              <h3 className="text-xl font-bold">
                Delivery Address
              </h3>
            </div>

            <p className="font-bold">
              {order.customer?.name}
            </p>

            <p className="text-gray-500 mt-2 leading-7">
              {order.customer?.address}
              <br />
              {order.customer?.city}, {order.customer?.state}
              <br />
              PIN: {order.customer?.pincode}
              <br />
              Phone: {order.customer?.phone}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Package className="text-orange-500" />

              <h3 className="text-xl font-bold">
                Payment Summary
              </h3>
            </div>

            <div className="space-y-3 text-gray-500">
              <div className="flex justify-between">
                <span>Subtotal</span>

                <span>
                  ₹{order.subtotal?.toLocaleString("en-IN")}
                </span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>

                <span>
                  ₹{order.shipping}
                </span>
              </div>

              <div className="flex justify-between border-t pt-3 text-gray-900 font-black text-xl">
                <span>Total</span>

                <span>
                  ₹{order.total?.toLocaleString("en-IN")}
                </span>
              </div>

              <p className="text-sm">
                Payment: {order.paymentMethod}
              </p>
            </div>
          </div>
        </div>

        {/* Ordered Products */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
          <h2 className="text-2xl font-bold mb-6">
            Ordered Products
          </h2>

          <div className="space-y-5">
            {order.products?.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-4"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-20 h-20 object-cover rounded-xl"
                />

                <div className="flex-1">
                  <h3 className="font-bold">
                    {product.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Quantity: {product.quantity}
                  </p>
                </div>

                <p className="font-black">
                  ₹{(product.price * product.quantity).toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => navigate("/my-orders")}
            className="bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-500 transition"
          >
            View My Orders
          </button>

          <Link
            to="/shop"
            className="bg-white border border-gray-200 px-8 py-4 rounded-xl font-bold text-center hover:border-orange-500 transition flex items-center justify-center gap-2"
          >
            <ShoppingBag size={19} />
            Continue Shopping
          </Link>
        </div>

      </div>
    </div>
  );
}

export default OrderSuccess;
