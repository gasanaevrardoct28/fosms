import { useEffect, useState } from 'react';

import api from '../../services/api';


function AdminDashboard() {

    const [stats, setStats] = useState(null);


    const fetchStats = async () => {

        try {

            const response = await api.get(
                '/dashboard/stats'
            );

            setStats(response.data);

        } catch(error){

            console.log(error);

        }

    };


    useEffect(() => {

        fetchStats();

    }, []);



    if(!stats){

        return (
            <div className="text-white">
                Loading dashboard...
            </div>
        )

    }



    return (

        <div>

            <h1 className="text-3xl font-bold mb-8">
                Admin Dashboard
            </h1>


            {/* STATS */}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">

                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

                    <h2 className="text-slate-400">
                        Products
                    </h2>

                    <p className="text-3xl font-bold mt-2">
                        {stats.totalProducts}
                    </p>

                </div>


                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

                    <h2 className="text-slate-400">
                        Orders
                    </h2>

                    <p className="text-3xl font-bold mt-2">
                        {stats.totalOrders}
                    </p>

                </div>


                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

                    <h2 className="text-slate-400">
                        Payments
                    </h2>

                    <p className="text-3xl font-bold mt-2">
                        {stats.totalPayments}
                    </p>

                </div>


                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

                    <h2 className="text-slate-400">
                        Revenue
                    </h2>

                    <p className="text-3xl font-bold mt-2">
                        {stats.totalRevenue} RWF
                    </p>

                </div>


                <div className="bg-slate-900 p-6 rounded-2xl border border-red-800">

                    <h2 className="text-red-400">
                        Unpaid Orders
                    </h2>

                    <p className="text-3xl font-bold mt-2 text-red-500">
                        {stats.unpaidOrders}
                    </p>

                </div>

            </div>


            {/* LOW STOCK PRODUCTS */}

            <div className="bg-slate-900 rounded-2xl p-6">

                <h2 className="text-2xl font-bold mb-6">
                    Low Stock Products
                </h2>

                {

                    stats.lowStockProducts.length === 0 ? (

                        <p className="text-slate-400">
                            No low stock products
                        </p>

                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full">

                                <thead>

                                    <tr className="border-b border-slate-700">

                                        <th className="text-left p-3">
                                            Product
                                        </th>

                                        <th className="text-left p-3">
                                            Stock
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {

                                        stats.lowStockProducts.map((product) => (

                                            <tr
                                                key={product.product_id}
                                                className="border-b border-slate-800"
                                            >

                                                <td className="p-3">
                                                    {product.product_name}
                                                </td>

                                                <td className="p-3 text-red-500 font-bold">
                                                    {product.stock_quantity}
                                                </td>

                                            </tr>

                                        ))

                                    }

                                </tbody>

                            </table>

                        </div>

                    )

                }

            </div>

        </div>

    )
}

export default AdminDashboard