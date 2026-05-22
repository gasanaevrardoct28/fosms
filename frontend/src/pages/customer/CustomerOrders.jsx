import { useEffect, useState } from 'react';

import api from '../../services/api';

function CustomerOrders() {

    const [orders, setOrders] = useState([]);

    const customer = JSON.parse(
        localStorage.getItem('customer')
    );



    const fetchOrders = async () => {

        try {

            if (!customer) {
                return;
            }

            const response = await api.get(
                `/orders/customer/${customer.customer_id}`
            );

            setOrders(response.data);

        } catch(error){

            console.log(error);

        }

    };


    useEffect(() => {

        fetchOrders();

    }, []);




    return (

        <div>

            <h1 className="text-3xl font-bold mb-6">
                My Orders
            </h1>


            {

                orders.length === 0 ? (

                    <div className="bg-slate-900 p-8 rounded-2xl text-center">

                        <p className="text-slate-400 text-lg">
                            No orders found
                        </p>

                    </div>

                ) : (

                    <div className="overflow-x-auto">

                        <table className="w-full bg-slate-900 rounded-xl overflow-hidden">

                            <thead className="bg-slate-800">

                                <tr>

                                    <th className="p-4 text-left">
                                        Order No
                                    </th>

                                    <th className="p-4 text-left">
                                        Product
                                    </th>

                                    <th className="p-4 text-left">
                                        Quantity
                                    </th>

                                    <th className="p-4 text-left">
                                        Total
                                    </th>

                                    <th className="p-4 text-left">
                                        Status
                                    </th>

                                    <th className="p-4 text-left">
                                        Date
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {

                                    orders.map((order) => (

                                        <tr
                                            key={order.order_id}
                                            className="border-b border-slate-800 hover:bg-slate-800 transition"
                                        >

                                            <td className="p-4">
                                                {order.order_number}
                                            </td>

                                            <td className="p-4">
                                                {order.product_name}
                                            </td>

                                            <td className="p-4">
                                                {order.quantity}
                                            </td>

                                            <td className="p-4">
                                                {order.total_amount} RWF
                                            </td>

                                            <td className="p-4">

                                                <span
                                                    className={
                                                        order.status === 'Paid'
                                                        ? 'bg-green-600 text-white px-3 py-1 rounded-full text-sm'
                                                        : 'bg-yellow-500 text-black px-3 py-1 rounded-full text-sm'
                                                    }
                                                >
                                                    {order.status}
                                                </span>

                                            </td>

                                            <td className="p-4">

                                                {
                                                    new Date(order.order_date)
                                                    .toLocaleDateString()
                                                }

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

    )
}

export default CustomerOrders;