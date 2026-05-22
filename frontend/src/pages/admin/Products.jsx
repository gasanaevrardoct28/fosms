import { useEffect, useState } from 'react';

import api from '../../services/api';

import {
    Pencil,
    Trash2
} from 'lucide-react';


function Products() {

    const [products, setProducts] = useState([]);

    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        product_code: '',
        product_name: '',
        unit_price: '',
        stock_quantity: ''
    });


    // FETCH PRODUCTS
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



    // HANDLE INPUT
    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };



    // SUBMIT PRODUCT
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            // UPDATE PRODUCT
            if(editingId){

                await api.put(
                    `/products/update/${editingId}`,
                    formData
                );

                alert('Product updated successfully');

                setEditingId(null);

            }else{

                // CREATE PRODUCT
                await api.post(
                    '/products/create',
                    formData
                );

                alert('Product created successfully');

            }

            // RESET FORM
            setFormData({
                product_code: '',
                product_name: '',
                unit_price: '',
                stock_quantity: ''
            });

            fetchProducts();

        } catch(error){

            console.log(error);

        }

    };



    // EDIT PRODUCT
    const editProduct = (product) => {

        setEditingId(product.product_id);

        setFormData({
            product_code: product.product_code,
            product_name: product.product_name,
            unit_price: product.unit_price,
            stock_quantity: product.stock_quantity
        });

    };



    // DELETE PRODUCT
    const deleteProduct = async (id) => {

        const confirmDelete = window.confirm(
            'Delete this product?'
        );

        if(confirmDelete){

            try {

                await api.delete(
                    `/products/delete/${id}`
                );

                fetchProducts();

            } catch(error){

                console.log(error);

            }

        }

    };



    return (

        <div>

            <h1 className="text-3xl font-bold mb-6">
                Products Management
            </h1>


            {/* FORM */}

            <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
            >

                <input
                    type="text"
                    name="product_code"
                    placeholder="Product Code"
                    value={formData.product_code}
                    onChange={handleChange}
                    className="p-3 rounded-lg bg-slate-900 border border-slate-700"
                />

                <input
                    type="text"
                    name="product_name"
                    placeholder="Product Name"
                    value={formData.product_name}
                    onChange={handleChange}
                    className="p-3 rounded-lg bg-slate-900 border border-slate-700"
                />

                <input
                    type="number"
                    name="unit_price"
                    placeholder="Unit Price"
                    value={formData.unit_price}
                    onChange={handleChange}
                    className="p-3 rounded-lg bg-slate-900 border border-slate-700"
                />

                <input
                    type="number"
                    name="stock_quantity"
                    placeholder="Stock Quantity"
                    value={formData.stock_quantity}
                    onChange={handleChange}
                    className="p-3 rounded-lg bg-slate-900 border border-slate-700"
                />

                <button
                    className={`p-3 rounded-lg font-semibold
                    ${
                        editingId
                        ? 'bg-yellow-600 hover:bg-yellow-700'
                        : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                >
                    {
                        editingId
                        ? 'Update Product'
                        : 'Add Product'
                    }
                </button>

            </form>


            {/* PRODUCTS TABLE */}

            <div className="overflow-x-auto">

                <table className="w-full bg-slate-900 rounded-xl overflow-hidden">

                    <thead className="bg-slate-800">

                        <tr>

                            <th className="p-4 text-left">
                                Code
                            </th>

                            <th className="p-4 text-left">
                                Name
                            </th>

                            <th className="p-4 text-left">
                                Price
                            </th>

                            <th className="p-4 text-left">
                                Stock
                            </th>

                            <th className="p-4 text-left">
                                Actions
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            products.map((product) => (

                                <tr
                                    key={product.product_id}
                                    className="border-b border-slate-800"
                                >

                                    <td className="p-4">
                                        {product.product_code}
                                    </td>

                                    <td className="p-4">
                                        {product.product_name}
                                    </td>

                                    <td className="p-4">
                                        {product.unit_price}
                                    </td>

                                    <td className="p-4">
                                        {product.stock_quantity}
                                    </td>

                                    <td className="p-4 flex gap-4">

                                        {/* EDIT */}

                                        <button
                                            onClick={() =>
                                                editProduct(product)
                                            }
                                            className="text-yellow-500"
                                        >
                                            <Pencil size={18} />
                                        </button>

                                        {/* DELETE */}

                                        <button
                                            onClick={() =>
                                                deleteProduct(product.product_id)
                                            }
                                            className="text-red-500"
                                        >
                                            <Trash2 size={18} />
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

export default Products