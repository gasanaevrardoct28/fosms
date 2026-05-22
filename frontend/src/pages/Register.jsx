import { useState } from 'react';

import { useNavigate, Link } from 'react-router-dom';

import api from '../services/api';


function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        customer_name: '',
        email: '',
        phone_number: '',
        password: ''
    });


    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post(
                '/auth/customer/register',
                formData
            );

            alert(response.data.message);

            navigate('/');

        } catch(error){

            console.log(error);

            alert('Registration failed');

        }

    };


    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">

            <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl shadow-lg">

                <h1 className="text-3xl font-bold text-center mb-6">
                    Customer Register
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <input
                        type="text"
                        name="customer_name"
                        placeholder="Full Name"
                        onChange={handleChange}
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        onChange={handleChange}
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
                    />

                    <input
                        type="text"
                        name="phone_number"
                        placeholder="Phone Number"
                        onChange={handleChange}
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        onChange={handleChange}
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
                    />

                    <button
                        className="w-full bg-green-600 hover:bg-green-700 p-3 rounded-lg font-semibold transition"
                    >
                        Register
                    </button>

                </form>

                <p className="text-center mt-4 text-slate-400">

                    Already have account?

                    <Link
                        to="/"
                        className="text-blue-500 ml-2"
                    >
                        Login
                    </Link>

                </p>

            </div>

        </div>

    )
}

export default Register