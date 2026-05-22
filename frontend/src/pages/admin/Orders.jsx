import { useEffect, useState } from 'react';

import api from '../../services/api';


function Orders() {

    const [orders, setOrders] = useState([]);


    const fetchOrders = async () => {

        try {

            const response = await api.get('/orders');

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
                Orders Management
            </h1>

            <div className="overflow-x-auto">

                <table className="w-full bg-slate-900 rounded-xl">

                    <thead className="bg-slate-800">

                        <tr>

                            <th className="p-4 text-left">
                                Order No
                            </th>

                            <th className="p-4 text-left">
                                Customer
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

                        </tr>

                    </thead>

                    <tbody>

                        {

                            orders.map((order) => (

                                <tr
                                    key={order.order_id}
                                    className="border-b border-slate-800"
                                >

                                    <td className="p-4">
                                        {order.order_number}
                                    </td>

                                    <td className="p-4">
                                        {order.customer_name}
                                    </td>

                                    <td className="p-4">
                                        {order.product_name}
                                    </td>

                                    <td className="p-4">
                                        {order.quantity}
                                    </td>

                                    <td className="p-4">
                                        {order.total_amount}
                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </div>

    )
}

export default Orders