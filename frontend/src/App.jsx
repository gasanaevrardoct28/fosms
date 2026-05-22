import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import AdminLayout from "./layouts/AdminLayout";
import CustomerLayout from "./layouts/CustomerLayout";

import AdminDashboard from "./pages/admin/AdminDashboard";
import Products from "./pages/admin/Products";
import Orders from "./pages/admin/Orders";
import Payments from "./pages/admin/Payments";
import Reports from "./pages/admin/Reports";

import CustomerProducts from "./pages/customer/CustomerProducts";
import CustomerOrders from "./pages/customer/CustomerOrders";
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import CustomerPayments from "./pages/customer/CustomerPayments";
import CustomerInvoices from "./pages/customer/CustomerInvoices";

import ProtectedCustomer from "./components/ProtectedCustomer";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* DEFAULT ROUTE */}
        <Route path="/" element={<Navigate to="/login" />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ================= ADMIN ROUTES ================= */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="payments" element={<Payments />} />
          <Route path="reports" element={<Reports />} />
        </Route>

        {/* ================= CUSTOMER ROUTES ================= */}
        <Route element={<ProtectedCustomer />}>
          <Route path="/customer" element={<CustomerLayout />}>

            <Route index element={<CustomerDashboard />} />
            <Route path="dashboard" element={<CustomerDashboard />} />
            <Route path="products" element={<CustomerProducts />} />
            <Route path="orders" element={<CustomerOrders />} />
            <Route path="payments" element={<CustomerPayments />} />
            <Route path="invoices" element={<CustomerInvoices />} />

          </Route>
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;