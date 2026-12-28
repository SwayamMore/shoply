
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  IndianRupee,
  Users,
  Package,
  Search,
  LogOut,
  Eye,
  X,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

import { useProducts } from "../context/ProductContext";

function AdminDashboard() {
  const navigate = useNavigate();

  const {
    products,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useProducts();

  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);

  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const emptyForm = {
    name: "",
    category: "",
    price: "",
    originalPrice: "",
    rating: "4.5",
    reviews: "0",
    image: "",
    badge: "NEW",
  };

  const [formData, setFormData] = useState(emptyForm);

  useEffect(() => {
    const savedOrders = JSON.parse(
      localStorage.getItem("shoplyOrders") || "[]"
    );

    setOrders(savedOrders);
  }, []);

  const totalRevenue = orders.reduce(
    (total, order) => total + Number(order.total || 0),
    0
  );

  const customers = new Set(
    orders.map((order) => order.customer?.email).filter(Boolean)
  );

  const stats = [
    {
      title: "Total Orders",
      value: orders.length,
      icon: ShoppingBag,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Total Products",
      value: products.length,
      icon: Package,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Customers",
      value: customers.size,
      icon: Users,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  const filteredOrders = orders.filter((order) => {
    const customerName = order.customer?.name || "";
    const orderId = order.id || "";

    return (
      orderId.toLowerCase().includes(search.toLowerCase()) ||
      customerName.toLowerCase().includes(search.toLowerCase())
    );
  });

  const updateOrderStatus = (orderId, newStatus) => {
    const updatedOrders = orders.map((order) =>
      order.id === orderId
        ? { ...order, status: newStatus }
        : order
    );

    setOrders(updatedOrders);
    localStorage.setItem("shoplyOrders", JSON.stringify(updatedOrders));

    const latestOrder = JSON.parse(
      localStorage.getItem("shoplyOrder") || "null"
    );

    if (latestOrder?.id === orderId) {
      localStorage.setItem(
        "shoplyOrder",
        JSON.stringify({ ...latestOrder, status: newStatus })
      );
    }

    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("shoplyAdmin");
    navigate("/admin-login");
  };

  const openAddForm = () => {
    setEditingProduct(null);
    setFormData(emptyForm);
    setShowProductForm(true);
  };

  const openEditForm = (product) => {
    setEditingProduct(product);

    setFormData({
      name: product.name || "",
      category: product.category || "",
      price: String(product.price ?? ""),
      originalPrice: String(product.originalPrice ?? ""),
      rating: String(product.rating ?? "4.5"),
      reviews: String(product.reviews ?? "0"),
      image: product.image || "",
      badge: product.badge || "NEW",
    });

    setShowProductForm(true);
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();

    const productData = {
      name: formData.name.trim(),
      category: formData.category.trim(),
      price: Number(formData.price),
      originalPrice: Number(formData.originalPrice),
      rating: Number(formData.rating),
      reviews: Number(formData.reviews),
      image: formData.image.trim(),
      badge: formData.badge.trim() || "NEW",
    };

    if (
      !productData.name ||
      !productData.category ||
      !productData.image ||
      !Number.isFinite(productData.price) ||
      !Number.isFinite(productData.originalPrice) ||
      productData.price <= 0 ||
      productData.originalPrice < productData.price ||
      !Number.isFinite(productData.rating) ||
      productData.rating < 0 ||
      productData.rating > 5 ||
      !Number.isInteger(productData.reviews) ||
      productData.reviews < 0
    ) {
      alert("Please enter valid product details.");
      return;
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
      alert("Product updated successfully!");
    } else {
      addProduct(productData);
      alert("Product added successfully!");
    }

    console.log("Product submitted:", productData);

    setShowProductForm(false);
    setEditingProduct(null);
    setFormData(emptyForm);
  };

  const handleDeleteProduct = (product) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${product.name}?`
    );

    if (confirmDelete) {
      deleteProduct(product.id);
      console.log("Deleted product:", product);
    }
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleString("en-IN");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white border-b px-5 md:px-10 py-5 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">
            SHOP<span className="text-orange-500">LY.</span> Admin
          </h1>
          <p className="text-sm text-gray-500">
            Manage your online store
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            to="/"
            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
          >
            View Store
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      <main className="p-5 md:p-10 max-w-7xl mx-auto">
        {/* Dashboard Heading */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Dashboard Overview
          </h2>
          <p className="text-gray-500 mt-1">
            Welcome to your SHOPLY admin panel.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="bg-white rounded-2xl p-6 shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-gray-500 text-sm">
                      {stat.title}
                    </p>
                    <h3 className="text-2xl font-bold mt-2">
                      {stat.value}
                    </h3>
                  </div>

                  <div className={`p-3 rounded-xl ${stat.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Orders */}
        <section className="bg-white rounded-2xl shadow-sm p-5 md:p-7 mb-10">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <div>
              <h2 className="text-xl font-bold">Recent Orders</h2>
              <p className="text-sm text-gray-500">
                View and manage customer orders
              </p>
            </div>

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-3 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border rounded-lg pl-10 pr-4 py-2 outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[750px]">
              <thead>
                <tr className="border-b text-gray-500 text-sm">
                  <th className="py-4">Order ID</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Details</th>
                  <th>Update Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="border-b last:border-0">
                    <td className="py-4 font-semibold">{order.id}</td>
                    <td>{order.customer?.name || "Customer"}</td>
                    <td className="font-semibold">
                      ₹{Number(order.total || 0).toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {order.status || "Order Placed"}
                      </span>
                    </td>

                    <td>
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-semibold"
                      >
                        <Eye size={17} />
                        View
                      </button>
                    </td>

                    <td>
                      <select
                        value={order.status || "Order Placed"}
                        onChange={(e) =>
                          updateOrderStatus(order.id, e.target.value)
                        }
                        className="border rounded-lg px-2 py-2 text-sm outline-none"
                      >
                        <option>Order Placed</option>
                        <option>Processing</option>
                        <option>Shipped</option>
                        <option>Delivered</option>
                      </select>
                    </td>
                  </tr>
                ))}

                {filteredOrders.length === 0 && (
                  <tr>
                    <td colSpan="6" className="text-center py-10 text-gray-500">
                      No orders found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Product Management */}
        <section className="bg-white rounded-2xl shadow-sm p-5 md:p-7">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <LayoutDashboard className="text-orange-500" />
                <h2 className="text-xl font-bold">Product Management</h2>
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Add, edit and delete store products
              </p>
            </div>

            <button
              onClick={openAddForm}
              className="flex items-center gap-2 bg-orange-500 text-white px-5 py-3 rounded-xl font-semibold hover:bg-orange-600"
            >
              <Plus size={19} />
              Add Product
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product) => (
              <div
                key={product.id}
                className="border rounded-xl overflow-hidden"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />

                <div className="p-4">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h3 className="font-bold">{product.name}</h3>
                      <p className="text-sm text-gray-500">
                        {product.category}
                      </p>
                    </div>

                    <span className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded">
                      {product.badge}
                    </span>
                  </div>

                  <div className="mt-3">
                    <span className="font-bold text-lg">
                      ₹{Number(product.price).toLocaleString("en-IN")}
                    </span>
                    <span className="text-gray-400 line-through text-sm ml-2">
                      ₹{Number(product.originalPrice).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => openEditForm(product)}
                      className="flex-1 flex justify-center items-center gap-2 border border-blue-500 text-blue-600 py-2 rounded-lg hover:bg-blue-50"
                    >
                      <Pencil size={16} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteProduct(product)}
                      className="flex-1 flex justify-center items-center gap-2 border border-red-500 text-red-600 py-2 rounded-lg hover:bg-red-50"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {products.length === 0 && (
              <p className="text-gray-500 col-span-full text-center py-10">
                No products available. Add your first product!
              </p>
            )}
          </div>
        </section>
      </main>

      {/* Add / Edit Product Modal */}
      {showProductForm && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-5 flex justify-between items-center">
              <h2 className="text-xl font-bold">
                {editingProduct ? "Edit Product" : "Add New Product"}
              </h2>

              <button
                onClick={() => setShowProductForm(false)}
                className="p-2 rounded-lg hover:bg-gray-100"
                aria-label="Close product form"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleProductSubmit} className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Product Name
                </label>
                <input
                  required
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Enter product name"
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Category
                </label>
                <input
                  required
                  type="text"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value })
                  }
                  placeholder="Example: Fashion"
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Selling Price (₹)
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Original Price (₹)
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    value={formData.originalPrice}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        originalPrice: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Rating (0–5)
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={formData.rating}
                    onChange={(e) =>
                      setFormData({ ...formData, rating: e.target.value })
                    }
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Reviews
                  </label>
                  <input
                    required
                    type="number"
                    min="0"
                    step="1"
                    value={formData.reviews}
                    onChange={(e) =>
                      setFormData({ ...formData, reviews: e.target.value })
                    }
                    className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Product Image URL
                </label>
                <input
                  required
                  type="url"
                  value={formData.image}
                  onChange={(e) =>
                    setFormData({ ...formData, image: e.target.value })
                  }
                  placeholder="https://example.com/product.jpg"
                  className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-orange-400"
                />
              </div>

              {formData.image && (
                <div>
                  <p className="text-sm font-semibold mb-2">Image Preview</p>
                  <img
                    src={formData.image}
                    alt="Product preview"
                    className="w-full h-40 object-cover rounded-xl"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Product Badge
                </label>
                <select
                  value={formData.badge}
                  onChange={(e) =>
                    setFormData({ ...formData, badge: e.target.value })
                  }
                  className="w-full border rounded-lg px-4 py-3 outline-none"
                >
                  <option value="NEW">NEW</option>
                  <option value="BEST SELLER">BEST SELLER</option>
                  <option value="POPULAR">POPULAR</option>
                  <option value="TRENDING">TRENDING</option>
                  <option value="SALE">SALE</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600"
              >
                {editingProduct ? "Update Product" : "Save Product"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-5 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold">Order Details</h2>
                <p className="text-sm text-gray-500">{selectedOrder.id}</p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="p-2 rounded-lg hover:bg-gray-100"
                aria-label="Close order details"
              >
                <X size={22} />
              </button>
            </div>

            <div className="p-5 space-y-6">
              <div>
                <h3 className="font-bold text-lg mb-3">
                  Customer Information
                </h3>
                <div className="bg-gray-50 rounded-xl p-4 space-y-2 text-sm">
                  <p>
                    <strong>Name:</strong>{" "}
                    {selectedOrder.customer?.name || "Not available"}
                  </p>
                  <p>
                    <strong>Email:</strong>{" "}
                    {selectedOrder.customer?.email || "Not available"}
                  </p>
                  <p>
                    <strong>Phone:</strong>{" "}
                    {selectedOrder.customer?.phone || "Not available"}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-3">Delivery Address</h3>
                <div className="bg-gray-50 rounded-xl p-4 text-sm">
                  {selectedOrder.customer?.address || "Address not available"}
                  {selectedOrder.customer?.city && `, ${selectedOrder.customer.city}`}
                  {selectedOrder.customer?.state && `, ${selectedOrder.customer.state}`}
                  {selectedOrder.customer?.pincode && ` - ${selectedOrder.customer.pincode}`}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-3">Ordered Products</h3>

                <div className="space-y-3">
                  {(selectedOrder.products || []).map((item, index) => (
                    <div
                      key={`${item.id || item.name}-${index}`}
                      className="flex items-center gap-4 border rounded-xl p-3"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                      )}

                      <div className="flex-1">
                        <h4 className="font-semibold">
                          {item.name || "Product"}
                        </h4>
                        <p className="text-sm text-gray-500">
                          Quantity: {item.quantity || 1}
                        </p>
                      </div>

                      <p className="font-bold">
                        ₹{(
                          Number(item.price || 0) *
                          Number(item.quantity || 1)
                        ).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-3">Payment Summary</h3>

                <div className="bg-gray-50 rounded-xl p-4 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>
                      ₹{Number(selectedOrder.subtotal || 0).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>
                      ₹{Number(selectedOrder.shipping || 0).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex justify-between border-t pt-3 font-bold text-base">
                    <span>Total</span>
                    <span>
                      ₹{Number(selectedOrder.total || 0).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <p>
                    <strong>Payment Method:</strong>{" "}
                    {selectedOrder.paymentMethod || "Not available"}
                  </p>

                  <p>
                    <strong>Order Date:</strong>{" "}
                    {formatDate(selectedOrder.date)}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    {selectedOrder.status || "Order Placed"}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t p-5">
              <button
                onClick={() => setSelectedOrder(null)}
                className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-orange-500 transition"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
