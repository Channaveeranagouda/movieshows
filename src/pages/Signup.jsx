import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [fullName, setFullName] = useState('');
    const [error, setError] = useState('');
    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

        try {
            await signup({ email, password, fullName });
            navigate('/login');
        } catch (err) {
            setError('Failed to create an account. ' + (err.message || ''));
        }
    };

    return (
        <div className="w-full h-screen">
            <div className="hidden sm:block absolute top-0 left-0 w-full h-full">
                <img
                    className="w-full h-full object-cover opacity-50"
                    src="https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8dc141a/f6d7434e-d6de-4185-a6d4-c77a2d08737b/US-en-20220502-popsignuptwoweeks-perspective_alpha_website_medium.jpg"
                    alt="Netflix Background"
                />
                <div className="bg-black/60 fixed top-0 left-0 w-full h-screen"></div>
            </div>

            <div className="fixed w-full px-4 py-24 z-50">
                <div className="max-w-[450px] h-[700px] mx-auto bg-black/75 text-white rounded-lg">
                    <div className="max-w-[320px] mx-auto py-16">
                        <h1 className="text-3xl font-bold">Sign Up</h1>
                        {error && <p className="p-3 bg-red-400 text-red-800 my-2 rounded text-sm">{error}</p>}

                        <form onSubmit={handleSubmit} className="w-full flex flex-col py-4">
                            <input
                                onChange={(e) => setFullName(e.target.value)}
                                className="p-3 my-2 bg-gray-700 rounded focus:outline-none focus:bg-gray-600"
                                type="text"
                                placeholder="Full Name"
                                required
                            />
                            <input
                                onChange={(e) => setEmail(e.target.value)}
                                className="p-3 my-2 bg-gray-700 rounded focus:outline-none focus:bg-gray-600"
                                type="email"
                                placeholder="Email"
                                autoComplete="email"
                                required
                            />
                            <input
                                onChange={(e) => setPassword(e.target.value)}
                                className="p-3 my-2 bg-gray-700 rounded focus:outline-none focus:bg-gray-600"
                                type="password"
                                placeholder="Password (min 6 chars)"
                                autoComplete="new-password"
                                required
                            />
                            <input
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="p-3 my-2 bg-gray-700 rounded focus:outline-none focus:bg-gray-600"
                                type="password"
                                placeholder="Confirm Password"
                                autoComplete="new-password"
                                required
                            />
                            <button className="bg-red-600 py-3 my-6 rounded font-bold hover:bg-red-700 transition">Sign Up</button>

                            <div className="flex justify-between items-center text-sm text-gray-400">
                                <p><input className="mr-2" type="checkbox" /> Remember me</p>
                                <p>Need Help?</p>
                            </div>

                            <p className="py-8">
                                <span className="text-gray-400">Already subscribed?</span>{' '}
                                <Link to="/login" className="hover:underline text-white font-bold">Sign In.</Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>

            {/* Logo overlay */}
            <div className="absolute top-4 left-4 z-50">
                <Link to="/" className="text-red-600 text-4xl font-bold font-netflix">NETFLIX</Link>
            </div>
        </div>
    );
};

export default Signup;
