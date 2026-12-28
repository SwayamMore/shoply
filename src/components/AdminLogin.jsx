
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, Eye, EyeOff, ShoppingBag } from "lucide-react";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      email === "admin@shoply.com" &&
      password === "admin123"
    ) {
      localStorage.setItem("shoplyAdmin", "true");
      console.log("Admin login successful");
      navigate("/admin");
    } else {
      setError("Invalid admin email or password.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-5 py-10">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-xl p-8 md:p-10">

        <div className="text-center mb-8">
          <div className="inline-flex bg-black p-4 rounded-2xl mb-5">
            <ShoppingBag size={32} className="text-white" />
          </div>

          <h1 className="text-3xl font-black">
            SHOP<span className="text-orange-500">LY.</span>
          </h1>

          <p className="text-orange-500 font-bold text-sm mt-2">
            ADMIN PORTAL
          </p>

          <p className="text-gray-500 mt-3">
            Login to manage your store.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="font-semibold block mb-2">
              Admin Email
            </label>

            <div className="relative">
              <Mail
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@shoply.com"
                required
                className="w-full border rounded-xl pl-12 pr-4 py-3 outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <div>
            <label className="font-semibold block mb-2">
              Password
            </label>

            <div className="relative">
              <LockKeyhole
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                required
                className="w-full border rounded-xl pl-12 pr-12 py-3 outline-none focus:border-orange-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-orange-500 transition"
          >
            Login to Dashboard
          </button>
        </form>

        <p className="text-center text-xs text-gray-400 mt-7">
          SHOPLY Admin · Demo Authentication
        </p>

      </div>
    </div>
  );
}

export default AdminLogin;
