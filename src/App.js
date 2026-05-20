import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";

import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";

import ProductPage from "./pages/ProductPage";

import CartPage from "./pages/CartPage";

import CheckoutPage from "./pages/CheckoutPage";

import LoginPage from "./pages/LoginPage";

import RegisterPage from "./pages/RegisterPage";

import AdminLoginPage from "./pages/AdminLoginPage";

import AdminPage from "./pages/AdminPage";

import OrdersPage from "./pages/OrdersPage";

import MyOrdersPage from "./pages/MyOrdersPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* PRODUCT DETAILS */}
        <Route
          path="/product/:id"
          element={<ProductPage />}
        />

        {/* CART */}
        <Route
          path="/cart"
          element={<CartPage />}
        />

        {/* CHECKOUT */}
        <Route
          path="/checkout"
          element={<CheckoutPage />}
        />

        {/* CUSTOMER LOGIN */}
        <Route
          path="/login"
          element={<LoginPage />}
        />

        {/* CUSTOMER REGISTER */}
        <Route
          path="/register"
          element={<RegisterPage />}
        />

        {/* CUSTOMER ORDERS */}
        <Route
          path="/my-orders"
          element={<MyOrdersPage />}
        />

        {/* ADMIN LOGIN */}
        <Route
          path="/admin-login"
          element={
            <AdminLoginPage />
          }
        />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminPage />
            </ProtectedRoute>
          }
        />

        {/* ADMIN ORDERS */}
        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrdersPage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;