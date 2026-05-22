import {
    LayoutDashboard,
    Package,
    ShoppingCart,
    CreditCard,
    BarChart3,
    LogOut,
    Menu
} from 'lucide-react';

import {
    Link,
    Outlet,
    useNavigate
} from 'react-router-dom';

import { useState } from 'react';


function AdminLayout() {

    const [open, setOpen] = useState(false);

    const navigate = useNavigate();


    // LOGOUT FUNCTION
    const logout = () => {

        localStorage.removeItem('admin');

        navigate('/');

    };


    return (

        <div className="min-h-screen flex bg-slate-950 text-white">

            {/* SIDEBAR */}

            <div className={`
                fixed md:static top-0 left-0
                h-full w-64 bg-slate-900
                border-r border-slate-800
                p-5 z-50
                transition-transform
                duration-300

                ${open ? 'translate-x-0' : '-translate-x-full'}
                md:translate-x-0
            `}>

                <h1 className="text-2xl font-bold mb-10">
                    FOSMS
                </h1>

                <nav className="space-y-3">

                    <Link
                        to="/admin/dashboard"
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition"
                    >
                        <LayoutDashboard size={20} />
                        Dashboard
                    </Link>

                    <Link
                        to="/admin/products"
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition"
                    >
                        <Package size={20} />
                        Products
                    </Link>

                    <Link
                        to="/admin/orders"
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition"
                    >
                        <ShoppingCart size={20} />
                        Orders
                    </Link>

                    <Link
                        to="/admin/payments"
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition"
                    >
                        <CreditCard size={20} />
                        Payments
                    </Link>

                    <Link
                        to="/admin/reports"
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition"
                    >
                        <BarChart3 size={20} />
                        Reports
                    </Link>

                    {/* LOGOUT */}

                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-600 transition mt-10"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>

                </nav>

            </div>

            {/* MAIN CONTENT */}

            <div className="flex-1">

                {/* TOPBAR */}

                <div className="bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between">

                    <button
                        onClick={() => setOpen(!open)}
                        className="md:hidden"
                    >
                        <Menu />
                    </button>

                    <h2 className="text-xl font-semibold">
                        Factory Order and Sales Management System
                    </h2>

                </div>

                {/* PAGE CONTENT */}

                <div className="p-6">

                    <Outlet />

                </div>

            </div>

        </div>

    )
}

export default AdminLayout