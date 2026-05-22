import { useState } from 'react';

import { useNavigate, Link } from 'react-router-dom';

import api from '../services/api';


function Login() {

    const navigate = useNavigate();

    const [isAdmin, setIsAdmin] = useState(false);

    const [formData, setFormData] = useState({
        username: '',
        email: '',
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

            if(isAdmin){

                const response = await api.post(
                    '/auth/admin/login',
                    {
                        username: formData.username,
                        password: formData.password
                    }
                );

                alert(response.data.message);

                localStorage.setItem("token", response.data.token);
localStorage.setItem("role", response.data.role);

navigate('/admin/dashboard');

            }else{

               const response = await api.post(
    '/auth/customer/login',
    {
        email: formData.email,
        password: formData.password
    }
);


localStorage.setItem("token", response.data.token);
localStorage.setItem("role", response.data.role);
localStorage.setItem("customer", JSON.stringify(response.data.user));

alert(response.data.message);

navigate('/customer/dashboard');

            }

        } catch(error){

            console.log(error);

            alert('Login failed');

        }

    };


    return (

        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">

            <div className="w-full max-w-md bg-slate-900 p-8 rounded-2xl shadow-lg">

                <h1 className="text-3xl font-bold text-center mb-6">
                    FOSMS Login
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    {

                        isAdmin ? (

                            <input
                                type="text"
                                name="username"
                                placeholder="Admin Username"
                                onChange={handleChange}
                                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
                            />

                        ) : (

                            <input
                                type="email"
                                name="email"
                                placeholder="Customer Email"
                                onChange={handleChange}
                                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
                            />

                        )

                    }

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        onChange={handleChange}
                        className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none"
                    />

                    <button
                        className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold transition"
                    >
                        Login
                    </button>

                </form>

                <button
                    onClick={() => setIsAdmin(!isAdmin)}
                    className="mt-4 w-full bg-slate-700 hover:bg-slate-600 p-3 rounded-lg"
                >
                    {

                        isAdmin
                        ? 'Switch to Customer Login'
                        : 'Switch to Admin Login'

                    }
                </button>

                {

                    !isAdmin && (

                        <p className="text-center mt-4 text-slate-400">

                            No account?

                            <Link
                                to="/register"
                                className="text-blue-500 ml-2"
                            >
                                Register
                            </Link>

                        </p>

                    )

                }

            </div>

        </div>

    )
}

export default Login