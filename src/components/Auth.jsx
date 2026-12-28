
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Mail, UserRound } from "lucide-react";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!formData.email || !formData.password) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!isLogin) {
      if (!formData.name.trim()) {
        setError("Please enter your name.");
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      const users = JSON.parse(
        localStorage.getItem("shoplyUsers") || "[]"
      );

      const existingUser = users.find(
        (user) => user.email === formData.email
      );

      if (existingUser) {
        setError("An account with this email already exists.");
        return;
      }

      users.push({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem("shoplyUsers", JSON.stringify(users));

      console.log("Signup form submitted:", {
        name: formData.name,
        email: formData.email,
      });

      alert("Account created successfully! Please login.");
      setIsLogin(true);

      setFormData({
        name: "",
        email: formData.email,
        password: "",
        confirmPassword: "",
      });

      return;
    }

    const users = JSON.parse(
      localStorage.getItem("shoplyUsers") || "[]"
    );

    const user = users.find(
      (item) =>
        item.email === formData.email &&
        item.password === formData.password
    );

    console.log("Login form submitted:", {
      email: formData.email,
    });

    if (!user) {
      setError("Invalid email or password.");
      return;
    }

    localStorage.setItem("shoplyUser", JSON.stringify({
      name: user.name,
      email: user.email,
    }));

    alert(`Welcome to SHOPLY, ${user.name}!`);
    navigate("/");
  };

  return (
    <section className="min-h-screen bg-gray-50 flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 sm:p-10">

        <div className="text-center mb-8">
          <Link to="/" className="text-3xl font-black">
            SHOP<span className="text-orange-500">LY.</span>
          </Link>

          <h1 className="text-2xl font-black mt-7">
            {isLogin ? "Welcome Back!" : "Create Account"}
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            {isLogin
              ? "Login to continue shopping with us."
              : "Join SHOPLY and discover something new."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold mb-2">
                Full Name
              </label>

              <div className="relative">
                <UserRound
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full border rounded-xl py-3 pl-12 pr-4 outline-none focus:border-orange-500"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold mb-2">
              Email Address
            </label>

            <div className="relative">
              <Mail
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                className="w-full border rounded-xl py-3 pl-12 pr-4 outline-none focus:border-orange-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Password
            </label>

            <div className="relative">
              <LockKeyhole
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full border rounded-xl py-3 pl-12 pr-12 outline-none focus:border-orange-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
              </button>
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="block text-sm font-semibold mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm password"
                className="w-full border rounded-xl py-3 px-4 outline-none focus:border-orange-500"
              />
            </div>
          )}

          {error && (
            <p className="text-red-500 text-sm font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-4 rounded-xl font-bold hover:bg-black transition"
          >
            {isLogin ? "Login to SHOPLY" : "Create Account"}
          </button>

        </form>

        <div className="text-center mt-7 text-sm text-gray-500">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
            className="ml-2 text-orange-500 font-bold"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </div>

        <Link
          to="/"
          className="block text-center text-sm text-gray-400 mt-7 hover:text-orange-500"
        >
          ← Back to Home
        </Link>

      </div>
    </section>
  );
}

export default Auth;
