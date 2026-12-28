
import {
  Mail,
  Phone,
  MapPin,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

import Logo from "./logo";
import { Link } from "react-router-dom";

function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();

    const email = e.target.email.value;

    console.log("Newsletter subscription:", { email });
    alert("Thank you for subscribing to SHOPLY!");

    e.target.reset();
  };

  return (
    <footer className="bg-black text-white pt-16">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14">

          {/* Brand */}
          <div>
            <div className="inline-block bg-white rounded-xl p-2">
              <Logo />
            </div>

            <p className="text-gray-400 leading-7 mt-6 max-w-xs">
              Discover your style with SHOPLY. Shop quality products,
              explore new collections, and enjoy a better shopping experience.
            </p>

            <div className="flex items-center gap-3 mt-6">
              {["IG", "X", "YT"].map((social) => (
                <a
                  key={social}
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="bg-gray-800 w-11 h-11 rounded-full flex items-center justify-center font-bold hover:bg-orange-500 transition"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>

            <ul className="space-y-4 text-gray-400">
              <li><Link to="/" className="hover:text-orange-500">Home</Link></li>
              <li><Link to="/shop" className="hover:text-orange-500">Shop</Link></li>
              <li><Link to="/categories" className="hover:text-orange-500">Categories</Link></li>
              <li><Link to="/deals" className="hover:text-orange-500">Deals</Link></li>
              <li><Link to="/wishlist" className="hover:text-orange-500">Wishlist</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-bold mb-6">Customer Service</h3>

            <ul className="space-y-4 text-gray-400">
              <li><Link to="/profile" className="hover:text-orange-500">My Account</Link></li>
              <li><Link to="/my-orders" className="hover:text-orange-500">My Orders</Link></li>
              <li><Link to="/cart" className="hover:text-orange-500">Shopping Cart</Link></li>
              <li><Link to="/auth" className="hover:text-orange-500">Login / Register</Link></li>
              <li><Link to="/contact" className="hover:text-orange-500">Contact Us</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Get In Touch</h3>

            <div className="space-y-5 text-gray-400">
              <div className="flex items-center gap-3">
                <MapPin size={19} className="text-orange-500" />
                <span>Mumbai, India</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={19} className="text-orange-500" />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={19} className="text-orange-500" />
                <span>support@shoply.com</span>
              </div>
            </div>

            <h4 className="font-bold mt-8 mb-3">
              Subscribe to Newsletter
            </h4>

            <form onSubmit={handleSubscribe} className="flex">
              <input
                type="email"
                name="email"
                required
                placeholder="Your email address"
                className="w-full min-w-0 px-4 py-3 rounded-l-xl bg-gray-800 text-white outline-none"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="bg-orange-500 px-4 rounded-r-xl hover:bg-orange-600 transition"
              >
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-7 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>
            © {new Date().getFullYear()} SHOPLY. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            <ShoppingBag size={16} />
            <span>Made with care for better shopping.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
