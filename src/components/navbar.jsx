
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingCart,
  Menu,
  X,
  UserRound,
} from "lucide-react";

import Logo from "./logo";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cartCount } = useCart();
  const { wishlistItems } = useWishlist();

  const user = JSON.parse(localStorage.getItem("shoplyUser") || "null");

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Categories", path: "/categories" },
    { name: "Deals", path: "/deals" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between">

        <Logo />

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-9">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-semibold text-gray-600 hover:text-orange-500 transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">

          <button
            onClick={() => console.log("Search clicked")}
            className="hidden sm:block text-gray-700 hover:text-orange-500"
            aria-label="Search"
          >
            <Search size={21} />
          </button>

          {/* Wishlist */}
          <Link
            to="/wishlist"
            className="relative text-gray-700 hover:text-orange-500"
            aria-label="Wishlist"
          >
            <Heart size={21} />

            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative text-gray-700 hover:text-orange-500"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={22} />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Account */}
          <Link
            to={user ? "/profile" : "/auth"}
            className="hidden sm:flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-500 transition"
          >
            <UserRound size={17} />
            {user ? "My Account" : "Login"}
          </Link>

          {/* Mobile Menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-gray-800"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-5 py-5 shadow-lg">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-gray-700 hover:text-orange-500"
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/wishlist"
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-gray-700"
            >
              My Wishlist ({wishlistItems.length})
            </Link>

            <Link
              to="/cart"
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-gray-700"
            >
              My Cart ({cartCount})
            </Link>

            <Link
              to={user ? "/profile" : "/auth"}
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-orange-500"
            >
              {user ? "My Account" : "Login / Sign Up"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
