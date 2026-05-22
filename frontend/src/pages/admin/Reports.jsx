import { useEffect, useState } from 'react';

import api from '../../services/api';


function Reports() {

    const [report, setReport] = useState(null);


    const fetchReport = async () => {

        try {

            const response = await api.get(
                '/reports/daily-sales'
            );

            setReport(response.data);

        } catch(error){

            console.log(error);

        }

    };


    useEffect(() => {

        fetchReport();

    }, []);



    return (

        <div>

            <h1 className="text-3xl font-bold mb-6">
                Daily Sales Report
            </h1>

            {

                report && (

                    <>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

                            <div className="bg-slate-900 p-6 rounded-xl">

                                <h2 className="text-slate-400">
                                    Total Sales
                                </h2>

                                <p className="text-3xl font-bold mt-2">
                                    {report.total_sales} RWF
                                </p>

                            </div>

                            <div className="bg-slate-900 p-6 rounded-xl">

                                <h2 className="text-slate-400">
                                    Total Orders
                                </h2>

                                <p className="text-3xl font-bold mt-2">
                                    {report.total_orders}
                                </p>

                            </div>

                        </div>


                        <div className="overflow-x-auto">

                            <table className="w-full bg-slate-900 rounded-xl">

                                <thead className="bg-slate-800">

                                    <tr>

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
                                            Amount
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {

                                        report.sales.map((sale, index) => (

                                            <tr
                                                key={index}
                                                className="border-b border-slate-800"
                                            >

                                                <td className="p-4">
                                                    {sale.customer_name}
                                                </td>

                                                <td className="p-4">
                                                    {sale.product_name}
                                                </td>

                                                <td className="p-4">
                                                    {sale.quantity}
                                                </td>

                                                <td className="p-4">
                                                    {sale.total_amount}
                                                </td>

                                            </tr>

                                        ))

                                    }

                                </tbody>

                            </table>

                        </div>

                    </>

                )

            }

        </div>

    )
}

export default Reports