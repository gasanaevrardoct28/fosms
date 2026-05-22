import { useEffect, useState } from 'react';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import api from '../../services/api';

function CustomerDashboard() {

    const customer = JSON.parse(
        localStorage.getItem('customer')
    );

    const [orders, setOrders] = useState([]);
    const [payments, setPayments] = useState([]);

    // SLIDER INDEX
    const [currentIndex, setCurrentIndex] = useState(0);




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




    // FETCH CUSTOMER PAYMENTS
    const fetchPayments = async () => {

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

        fetchOrders();
        fetchPayments();

    }, []);




    // CALCULATIONS
    const totalOrders = orders.length;

    const paidOrders =
        orders.filter(order => order.status === 'Paid').length;

    const unpaidOrders =
        orders.filter(order => order.status !== 'Paid').length;

    const totalPayments =
        payments.reduce(
            (total, payment) =>
                total + Number(payment.amount_paid),
            0
        );




    // SLIDER FUNCTIONS
    const nextSlide = () => {

        if(currentIndex < orders.length - 1){
            setCurrentIndex(currentIndex + 1);
        }

    };



    const prevSlide = () => {

        if(currentIndex > 0){
            setCurrentIndex(currentIndex - 1);
        }

    };




    return (

        <div>

            {/* HEADER */}
            <div className="mb-8">

                <h1 className="text-4xl font-bold">

                    Welcome,
                    {' '}
                    {customer?.customer_name || "Customer"}

                </h1>

                <p className="text-slate-400 mt-2">
                    Manage your orders, products, and payments
                </p>

            </div>





            {/* SUMMARY CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">

                {/* TOTAL ORDERS */}
                <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

                    <h2 className="text-slate-400">
                        Total Orders
                    </h2>

                    <p className="text-4xl font-bold mt-3">
                        {totalOrders}
                    </p>

                </div>




                {/* PAID ORDERS */}
                <div className="bg-green-900/30 p-6 rounded-2xl border border-green-700">

                    <h2 className="text-green-300">
                        Paid Orders
                    </h2>

                    <p className="text-4xl font-bold mt-3 text-white">
                        {paidOrders}
                    </p>

                </div>




                {/* UNPAID ORDERS */}
                <div className="bg-yellow-700/20 p-6 rounded-2xl border border-yellow-600">

                    <h2 className="text-yellow-300">
                        Unpaid Orders
                    </h2>

                    <p className="text-4xl font-bold mt-3 text-white">
                        {unpaidOrders}
                    </p>

                </div>




                {/* TOTAL PAYMENTS */}
                <div className="bg-blue-900/30 p-6 rounded-2xl border border-blue-700">

                    <h2 className="text-blue-300">
                        Total Payments
                    </h2>

                    <p className="text-3xl font-bold mt-3 text-white">
                        {totalPayments} RWF
                    </p>

                </div>

            </div>






            {/* RECENT PRODUCTS SLIDER */}
            <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 overflow-hidden">

                <div className="flex items-center justify-between mb-6">

                    <div>

                        <h2 className="text-2xl font-bold">
                            Purchased Products
                        </h2>

                        <p className="text-slate-400 mt-1">
                            Browse your recent orders
                        </p>

                    </div>




                    {/* ARROWS */}
                    <div className="flex gap-3">

                        <button
                            onClick={prevSlide}
                            className="bg-slate-800 hover:bg-slate-700 p-3 rounded-full transition"
                        >
                            <ChevronLeft size={20} />
                        </button>

                        <button
                            onClick={nextSlide}
                            className="bg-slate-800 hover:bg-slate-700 p-3 rounded-full transition"
                        >
                            <ChevronRight size={20} />
                        </button>

                    </div>

                </div>





                {

                    orders.length === 0 ? (

                        <div className="text-center py-10">

                            <p className="text-slate-400 text-lg">
                                No products purchased yet
                            </p>

                        </div>

                    ) : (

                        <div className="relative overflow-hidden">

                            <div
                                className="flex transition-transform duration-500 ease-in-out"
                                style={{
                                    transform:
                                        `translateX(-${currentIndex * 100}%)`
                                }}
                            >

                                {

                                    orders.map((order) => (

                                        <div
                                            key={order.order_id}
                                            className="min-w-full"
                                        >

                                            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">

                                                <div className="flex items-center justify-between mb-5">

                                                    <h3 className="text-2xl font-bold">
                                                        {order.product_name}
                                                    </h3>

                                                    <span
                                                        className={
                                                            order.status === 'Paid'
                                                            ? 'bg-green-600 text-white px-3 py-1 rounded-full text-xs'
                                                            : 'bg-yellow-500 text-black px-3 py-1 rounded-full text-xs'
                                                        }
                                                    >
                                                        {order.status}
                                                    </span>

                                                </div>





                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">

                                                    <div className="bg-slate-900 p-4 rounded-xl">

                                                        <p className="text-slate-400">
                                                            Order Code
                                                        </p>

                                                        <p className="font-semibold mt-1">
                                                            {order.order_number}
                                                        </p>

                                                    </div>




                                                    <div className="bg-slate-900 p-4 rounded-xl">

                                                        <p className="text-slate-400">
                                                            Quantity
                                                        </p>

                                                        <p className="font-semibold mt-1">
                                                            {order.quantity}
                                                        </p>

                                                    </div>




                                                    <div className="bg-slate-900 p-4 rounded-xl">

                                                        <p className="text-slate-400">
                                                            Total Amount
                                                        </p>

                                                        <p className="font-semibold mt-1">
                                                            {order.total_amount} RWF
                                                        </p>

                                                    </div>




                                                    <div className="bg-slate-900 p-4 rounded-xl">

                                                        <p className="text-slate-400">
                                                            Order Date
                                                        </p>

                                                        <p className="font-semibold mt-1">

                                                            {
                                                                new Date(order.order_date)
                                                                .toLocaleDateString()
                                                            }

                                                        </p>

                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                    ))

                                }

                            </div>

                        </div>

                    )

                }

            </div>

        </div>
    );
}

export default CustomerDashboard;