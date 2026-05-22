import { useEffect, useState } from 'react';

import api from '../../services/api';


function CustomerInvoices() {

    const [payments, setPayments] = useState([]);

    const customer = JSON.parse(
        localStorage.getItem('customer')
    );


    const fetchInvoices = async () => {

        try {

            const response = await api.get(
                `/payments/customer/${customer.customer_id}`
            );

            setPayments(response.data);

        } catch(error){

            console.log(error);

        }

    };


    useEffect(() => {

        fetchInvoices();

    }, []);



    // DOWNLOAD INVOICE
    const downloadInvoice = (paymentId) => {

        window.open(
            `http://localhost:5000/api/payments/invoice/${paymentId}`
        );

    };



    return (

        <div>

            <h1 className="text-3xl font-bold mb-6">
                Invoices
            </h1>


            <div className="overflow-x-auto">

                <table className="w-full bg-slate-900 rounded-xl">

                    <thead className="bg-slate-800">

                        <tr>

                            <th className="p-4 text-left">
                                Invoice
                            </th>

                            <th className="p-4 text-left">
                                Order
                            </th>

                            <th className="p-4 text-left">
                                Amount
                            </th>

                            <th className="p-4 text-left">
                                Date
                            </th>

                            <th className="p-4 text-left">
                                Action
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
                                        INV-{payment.payment_id}
                                    </td>

                                    <td className="p-4">
                                        {payment.order_number}
                                    </td>

                                    <td className="p-4">
                                        {payment.amount_paid}
                                    </td>

                                    <td className="p-4">
                                        {payment.payment_date}
                                    </td>

                                    <td className="p-4">

                                        <button
                                            onClick={() =>
                                                downloadInvoice(
                                                    payment.payment_id
                                                )
                                            }
                                            className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
                                        >
                                            Download
                                        </button>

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

export default CustomerInvoices