import { Navigate, Outlet } from "react-router-dom";

const ProtectedCustomer = () => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) return <Navigate to="/login" replace />;

    if (role !== "customer") return <Navigate to="/login" replace />;

    return <Outlet />;
};

export default ProtectedCustomer;