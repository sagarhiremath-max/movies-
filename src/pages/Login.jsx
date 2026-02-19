import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="w-full h-screen">
            <img
                className="hidden sm:block absolute w-full h-full object-cover opacity-50"
                src="https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg"
                alt="/"
            />
            <div className="bg-black/60 fixed top-0 left-0 w-full h-screen"></div>
            <div className="fixed w-full px-4 py-24 z-50">
                <div className="max-w-[450px] h-[600px] mx-auto bg-black/75 text-white rounded-lg p-8 md:p-12">
                    <h1 className="text-3xl font-bold mb-8">Sign In</h1>
                    {error && <p className="p-3 bg-red-400 my-2 text-sm text-center rounded">{error}</p>}
                    <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
                        <input
                            onChange={(e) => setEmail(e.target.value)}
                            className="p-3 my-2 bg-gray-700 rounded text-white outline-none focus:bg-gray-600 focus:ring-2 focus:ring-red-600"
                            type="email"
                            placeholder="Email"
                            autoComplete="email"
                            required
                        />
                        <input
                            onChange={(e) => setPassword(e.target.value)}
                            className="p-3 my-2 bg-gray-700 rounded text-white outline-none focus:bg-gray-600 focus:ring-2 focus:ring-red-600"
                            type="password"
                            placeholder="Password"
                            autoComplete="current-password"
                            required
                        />
                        <button className="bg-red-600 py-3 my-6 rounded font-bold hover:bg-red-700 transition duration-300">
                            Sign In
                        </button>

                        <div className="flex justify-between items-center text-sm text-gray-500">
                            <p><input className="mr-2" type="checkbox" />Remember me</p>
                            <p>Need Help?</p>
                        </div>
                        <div className="py-8">
                            <span className="text-gray-500">New to Netflix?</span>{' '}
                            <Link to="/signup" className="text-white hover:underline">
                                Sign up now.
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Login;
