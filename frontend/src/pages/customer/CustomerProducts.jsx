import { useEffect, useState } from 'react';

import api from '../../services/api';


function CustomerProducts() {

    const [products, setProducts] = useState([]);

    const [quantity, setQuantity] = useState({});


    const customer = JSON.parse(
        localStorage.getItem('customer')
    );


    const fetchProducts = async () => {

        try {

            const response = await api.get('/products');

            setProducts(response.data);

        } catch(error){

            console.log(error);

        }

    };


    useEffect(() => {

        fetchProducts();

    }, []);



    // PLACE ORDER
  
const placeOrder = async (product) => {

    try {

        const customer = JSON.parse(localStorage.getItem('customer'));
        const token = localStorage.getItem('token');

        if (!customer) {
            alert("Customer not found. Please login again.");
            return;
        }

        await api.post('/orders/create', {

            customer_id: customer.customer_id || customer.id,

            product_id: product.product_id,

            quantity: quantity[product.product_id] || 1

        }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        alert('Order placed successfully');

    } catch (error) {
    console.log("ORDER ERROR FULL:", error);
    console.log("RESPONSE:", error.response?.data);
    alert(error.response?.data?.message || 'Failed to place order');
}
};
    return (

        <div>

            <h1 className="text-3xl font-bold mb-8">
                Products
            </h1>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {

                    products.map((product) => (

                        <div
                            key={product.product_id}
                            className="bg-slate-900 p-6 rounded-2xl border border-slate-800"
                        >

                            <h2 className="text-2xl font-bold mb-2">
                                {product.product_name}
                            </h2>

                            <p className="text-slate-400 mb-2">
                                Code: {product.product_code}
                            </p>

                            <p className="text-xl font-semibold mb-2">
                                {product.unit_price} RWF
                            </p>

                            <p className="mb-4">
                                Stock:
                                {' '}
                                {product.stock_quantity}
                            </p>


                            <input
                                type="number"
                                min="1"
                                placeholder="Quantity"
                                onChange={(e) =>
                                    setQuantity({
                                        ...quantity,
                                        [product.product_id]:
                                            e.target.value
                                    })
                                }
                                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 mb-4"
                            />


                            <button
                                onClick={() =>
                                    placeOrder(product)
                                }
                                className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg"
                            >
                                Place Order
                            </button>

                        </div>

                    ))

                }

            </div>

        </div>

    )
}

export default CustomerProducts