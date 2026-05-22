import { useEffect, useState } from 'react';

import api from '../../services/api';


function CustomerPayments() {

    const [orders, setOrders] = useState([]);

    const customer = JSON.parse(
        localStorage.getItem('customer')
    );




    // FETCH CUSTOMER ORDERS
    const fetchOrders = async () => {

        try {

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





    // MAKE PAYMENT
    const makePayment = async (order) => {

        try {

            await api.post('/payments/create', {

                order_id: order.order_id,

                customer_id: customer.customer_id,

                amount_paid: order.total_amount,

                payment_method: 'Cash'

            });

            alert('Payment successful');

            fetchOrders();

        } catch(error){

            console.log(error);

            alert('Payment failed');

        }

    };





    return (

        <div>

            <div className="mb-8">

                <h1 className="text-3xl font-bold">
                    Payments
                </h1>

                <p className="text-slate-400 mt-2">
                    Complete unpaid orders and view payment status
                </p>

            </div>





            <div className="overflow-x-auto">

                <table className="w-full bg-slate-900 rounded-2xl overflow-hidden">

                    <thead className="bg-slate-800">

                        <tr>

                            <th className="p-4 text-left">
                                Order No
                            </th>

                            <th className="p-4 text-left">
                                Product
                            </th>

                            <th className="p-4 text-left">
                                Amount
                            </th>

                            <th className="p-4 text-left">
                                Status
                            </th>

                            <th className="p-4 text-left">
                                Action
                            </th>

                        </tr>

                    </thead>





                    <tbody>

                        {

                            orders.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan="5"
                                        className="p-8 text-center text-slate-400"
                                    >
                                        No orders available
                                    </td>

                                </tr>

                            ) : (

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
                                            {order.total_amount} RWF
                                        </td>





                                        {/* STATUS */}
                                        <td className="p-4">

                                            {

                                                order.status === 'Paid'

                                                ? (

                                                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm">

                                                        Paid

                                                    </span>

                                                )

                                                : (

                                                    <span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm">

                                                        Pending

                                                    </span>

                                                )

                                            }

                                        </td>





                                        {/* ACTION */}
                                        <td className="p-4">

                                            {

                                                order.status !== 'Paid'

                                                ? (

                                                    <button
                                                        onClick={() =>
                                                            makePayment(order)
                                                        }
                                                        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
                                                    >
                                                        Pay Now
                                                    </button>

                                                )

                                                : (

                                                    <span className="text-green-400 font-semibold">
                                                        Completed
                                                    </span>

                                                )

                                            }

                                        </td>

                                    </tr>

                                ))

                            )

                        }

                    </tbody>

                </table>

            </div>

        </div>

    )
}

export default CustomerPayments;