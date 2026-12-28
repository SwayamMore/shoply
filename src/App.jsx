
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/navbar";
import Footer from "./components/Footer";
import MagicalCursor from "./components/MagicalCursor";

import Hero from "./components/Hero";
import FeaturedProducts from "./components/FeaturedProducts";
import Category from "./components/Category";
import SpecialOffer from "./components/SpecialOffer";

import Cart from "./components/Cart";
import ProductDetails from "./components/ProductDetails";
import Shop from "./components/Shop";
import Wishlist from "./components/Wishlist";
import Auth from "./components/Auth";
import Profile from "./components/Profile";
import Checkout from "./components/Checkout";
import OrderSuccess from "./components/OrderSuccess";
import MyOrders from "./components/MyOrders";
import Deals from "./components/Deals";
import Categories from "./components/Categories";
import Contact from "./components/Contact";
import NotFound from "./components/NotFound";

import AdminDashboard from "./components/AdminDashboard";
import AdminLogin from "./components/AdminLogin";

import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { ProductProvider } from "./context/ProductContext";

function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Category />
      <SpecialOffer />
    </>
  );
}

function ProtectedAdmin() {
  const isAdmin = localStorage.getItem("shoplyAdmin") === "true";

  return isAdmin ? <AdminDashboard /> : <Navigate to="/admin-login" replace />;
}

function StoreLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

function App() {
  return (
    <ProductProvider>
      <CartProvider>
        <WishlistProvider>
          <BrowserRouter>
            <MagicalCursor />

            <Routes>
              <Route
                path="/admin-login"
                element={
                  localStorage.getItem("shoplyAdmin") === "true"
                    ? <Navigate to="/admin" replace />
                    : <AdminLogin />
                }
              />

              <Route path="/admin" element={<ProtectedAdmin />} />

              <Route path="/" element={<StoreLayout><Home /></StoreLayout>} />
              <Route path="/shop" element={<StoreLayout><Shop /></StoreLayout>} />
              <Route path="/categories" element={<StoreLayout><Categories /></StoreLayout>} />
              <Route path="/deals" element={<StoreLayout><Deals /></StoreLayout>} />
              <Route path="/contact" element={<StoreLayout><Contact /></StoreLayout>} />
              <Route path="/cart" element={<StoreLayout><Cart /></StoreLayout>} />
              <Route path="/wishlist" element={<StoreLayout><Wishlist /></StoreLayout>} />
              <Route path="/product/:id" element={<StoreLayout><ProductDetails /></StoreLayout>} />
              <Route path="/auth" element={<StoreLayout><Auth /></StoreLayout>} />
              <Route path="/profile" element={<StoreLayout><Profile /></StoreLayout>} />
              <Route path="/checkout" element={<StoreLayout><Checkout /></StoreLayout>} />
              <Route path="/order-success" element={<StoreLayout><OrderSuccess /></StoreLayout>} />
              <Route path="/my-orders" element={<StoreLayout><MyOrders /></StoreLayout>} />

              <Route path="*" element={<StoreLayout><NotFound /></StoreLayout>} />
            </Routes>
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </ProductProvider>
  );
}

export default App;
