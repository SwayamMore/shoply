
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  LogOut,
  ShoppingBag,
  Heart,
  ArrowLeft,
  Package,
  ChevronRight,
} from "lucide-react";

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem("shoplyUser");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      navigate("/auth");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("shoplyUser");

    console.log("User logged out");

    navigate("/auth");
  };

  if (!user) {
    return null;
  }

  return (
    <section className="min-h-screen bg-gray-50 py-14">
      <div className="max-w-4xl mx-auto px-5">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-orange-500 mb-8"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="bg-white rounded-3xl shadow-sm overflow-hidden">

          <div className="bg-black text-white p-8 md:p-12">
            <div className="flex items-center gap-5">
              <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center">
                <UserRound size={40} />
              </div>

              <div>
                <p className="text-gray-300 text-sm">
                  Welcome back
                </p>

                <h1 className="text-3xl font-black mt-1">
                  {user.name}
                </h1>

                <p className="text-gray-400 text-sm mt-1">
                  SHOPLY Customer
                </p>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-10">

            <h2 className="text-2xl font-black mb-7">
              Account Information
            </h2>

            <div className="space-y-5">

              <div className="flex items-center gap-4 p-5 bg-gray-50 rounded-xl">
                <UserRound className="text-orange-500" size={23} />

                <div>
                  <p className="text-sm text-gray-400">Full Name</p>
                  <p className="font-bold text-gray-900">{user.name}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-5 bg-gray-50 rounded-xl">
                <Mail className="text-orange-500" size={23} />

                <div>
                  <p className="text-sm text-gray-400">Email Address</p>
                  <p className="font-bold text-gray-900">{user.email}</p>
                </div>
              </div>

            </div>

            <h2 className="text-xl font-black mt-10 mb-5">
              My Account
            </h2>

            <div className="grid sm:grid-cols-2 gap-4">

              <Link
                to="/my-orders"
                className="flex items-center justify-between gap-3 p-5 border rounded-xl hover:border-orange-500 transition"
              >
                <div className="flex items-center gap-3">
                  <Package className="text-orange-500" />
                  <span className="font-bold">My Orders</span>
                </div>

                <ChevronRight size={18} />
              </Link>

              <Link
                to="/shop"
                className="flex items-center gap-3 p-5 border rounded-xl hover:border-orange-500 transition"
              >
                <ShoppingBag className="text-orange-500" />
                <span className="font-bold">Continue Shopping</span>
              </Link>

              <Link
                to="/wishlist"
                className="flex items-center gap-3 p-5 border rounded-xl hover:border-orange-500 transition"
              >
                <Heart className="text-orange-500" />
                <span className="font-bold">My Wishlist</span>
              </Link>

            </div>

            <button
              onClick={handleLogout}
              className="w-full mt-10 flex items-center justify-center gap-3 bg-red-50 text-red-500 py-4 rounded-xl font-bold hover:bg-red-500 hover:text-white transition"
            >
              <LogOut size={20} />
              Logout
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Profile;
