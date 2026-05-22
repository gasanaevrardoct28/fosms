import { useEffect, useState } from 'react';

import api from '../../services/api';


function Payments() {

    const [payments, setPayments] = useState([]);


    const fetchPayments = async () => {

        try {

            const response = await api.get('/payments');

            setPayments(response.data);

        } catch(error){

            console.log(error);

        }

    };


    useEffect(() => {

        fetchPayments();

    }, []);



    return (

        <div>

            <h1 className="text-3xl font-bold mb-6">
                Payments Management
            </h1>

            <div className="overflow-x-auto">

                <table className="w-full bg-slate-900 rounded-xl">

                    <thead className="bg-slate-800">

                        <tr>

                            <th className="p-4 text-left">
                                Order
                            </th>

                            <th className="p-4 text-left">
                                Customer
                            </th>

                            <th className="p-4 text-left">
                                Amount
                            </th>

                            <th className="p-4 text-left">
                                Method
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            payments.map((payment) => (

                                <tr
                                    key={payment.payment_id}
                                    className="border-b border-slate-800"
                                >

                                    <td className="p-4">
                                        {payment.order_number}
                                    </td>

                                    <td className="p-4">
                                        {payment.customer_name}
                                    </td>

                                    <td className="p-4">
                                        {payment.amount_paid}
                                    </td>

                                    <td className="p-4">
                                        {payment.payment_method}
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

export default Payments