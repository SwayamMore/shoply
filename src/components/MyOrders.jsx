
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Package,
  ShoppingBag,
  ArrowRight,
  CalendarDays,
  Receipt,
} from "lucide-react";

function MyOrders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const user = JSON.parse(
      localStorage.getItem("shoplyUser") || "null"
    );

    if (!user) {
      navigate("/auth");
      return;
    }

    const savedOrders = JSON.parse(
      localStorage.getItem("shoplyOrders") || "[]"
    );

    setOrders(savedOrders);
  }, [navigate]);

  const viewOrder = (order) => {
    localStorage.setItem(
      "shoplyOrder",
      JSON.stringify(order)
    );

    navigate("/order-success");
  };

  return (
    <div className="bg-gray-50 min-h-screen py-14 px-5">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-10">
          <div>
            <p className="text-orange-500 font-bold uppercase tracking-wider text-sm">
              Your Account
            </p>

            <h1 className="text-4xl font-black mt-2">
              My Orders
            </h1>

            <p className="text-gray-500 mt-2">
              Track and manage all your SHOPLY orders.
            </p>
          </div>

          <Link
            to="/shop"
            className="bg-black text-white px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-orange-500 transition"
          >
            <ShoppingBag size={19} />
            Continue Shopping
          </Link>
        </div>

        {/* Order Count */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-8 flex items-center gap-4">
          <div className="bg-orange-100 text-orange-500 p-4 rounded-xl">
            <Package size={28} />
          </div>

          <div>
            <p className="text-gray-500 text-sm">
              Total Orders
            </p>

            <h2 className="text-3xl font-black">
              {orders.length}
            </h2>
          </div>
        </div>

        {/* Empty State */}
        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm">
            <ShoppingBag
              size={65}
              className="mx-auto text-gray-300 mb-5"
            />

            <h2 className="text-2xl font-bold">
              No Orders Yet
            </h2>

            <p className="text-gray-500 mt-3">
              Your order history will appear here after checkout.
            </p>

            <Link
              to="/shop"
              className="inline-flex mt-7 bg-orange-500 text-white px-7 py-3 rounded-xl font-bold hover:bg-black transition"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-6">

            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
              >

                {/* Order Header */}
                <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-5">

                  <div className="flex flex-wrap gap-7">

                    <div>
                      <p className="text-xs text-gray-400 uppercase font-bold mb-2">
                        Order ID
                      </p>

                      <p className="font-bold">
                        {order.id}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 uppercase font-bold mb-2 flex items-center gap-1">
                        <CalendarDays size={13} />
                        Order Date
                      </p>

                      <p className="font-semibold text-gray-700">
                        {order.date}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-400 uppercase font-bold mb-2">
                        Status
                      </p>

                      <span className="inline-block bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                        {order.status}
                      </span>
                    </div>

                  </div>

                  <div className="md:text-right">
                    <p className="text-xs text-gray-400 uppercase font-bold mb-2">
                      Total Amount
                    </p>

                    <p className="text-2xl font-black">
                      ₹{order.total?.toLocaleString("en-IN")}
                    </p>
                  </div>

                </div>

                {/* Products */}
                <div className="p-6">

                  <div className="flex items-center gap-2 mb-5">
                    <Receipt size={19} className="text-orange-500" />

                    <h3 className="font-bold">
                      Order Items ({order.products?.length || 0})
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    {order.products?.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl min-w-0"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />

                        <div>
                          <p className="font-bold text-sm">
                            {product.name}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            Qty: {product.quantity}
                          </p>

                          <p className="text-sm font-bold mt-1">
                            ₹{(product.price * product.quantity).toLocaleString("en-IN")}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* View Details */}
                  <div className="border-t border-gray-100 mt-6 pt-5 flex justify-between items-center">
                    <p className="text-sm text-gray-500">
                      Payment: {order.paymentMethod}
                    </p>

                    <button
                      onClick={() => viewOrder(order)}
                      className="flex items-center gap-2 bg-black text-white px-5 py-3 rounded-xl text-sm font-bold hover:bg-orange-500 transition"
                    >
                      View Details
                      <ArrowRight size={17} />
                    </button>
                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default MyOrders;
