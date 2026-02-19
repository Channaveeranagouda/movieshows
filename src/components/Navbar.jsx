import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaSignOutAlt, FaSearch, FaBell } from 'react-icons/fa';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className={`fixed w-full p-4 z-50 transition-colors duration-300 ${isScrolled ? 'bg-black' : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent'}`}>
            <div className="flex items-center justify-between px-4 md:px-12">
                <Link to="/" className="text-red-600 text-3xl font-bold font-netflix tracking-tighter cursor-pointer">
                    NETFLIX
                </Link>

                {currentUser && (
                    <div className="flex items-center space-x-4 text-white">
                        <Link to="/" className="hover:text-gray-300 hidden md:inline">Home</Link>
                        <Link to="/tv" className="hover:text-gray-300 hidden md:inline">TV Shows</Link>
                        <Link to="/movies" className="hover:text-gray-300 hidden md:inline">Movies</Link>
                        <Link to="/latest" className="hover:text-gray-300 hidden md:inline">Latest</Link>
                        <Link to="/mylist" className="hover:text-gray-300 hidden md:inline">My List</Link>
                    </div>
                )}

                {currentUser ? (
                    <div className="flex items-center space-x-6 text-white text-lg">
                        <FaSearch className="cursor-pointer hover:text-gray-300" />
                        <span className="hidden md:inline cursor-pointer hover:text-gray-300">Kids</span>
                        <FaBell className="cursor-pointer hover:text-gray-300" />
                        <button
                            onClick={handleLogout}
                            className="flex items-center bg-red-600 px-3 py-1 rounded text-sm hover:bg-red-700 transition"
                        >
                            Sign Out
                            <FaSignOutAlt className="ml-2" />
                        </button>
                    </div>
                ) : (
                    <div className="space-x-4">
                        <Link to="/login" className="text-white px-4 py-1.5 rounded bg-red-600 font-semibold hover:bg-red-700">Sign In</Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
