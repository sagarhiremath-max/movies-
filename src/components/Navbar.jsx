import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, LogOut, User } from 'lucide-react';
import useDebounce from '../hooks/useDebounce';

const Navbar = () => {
    const { user, login, logout } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [isScrolled, setIsScrolled] = useState(false);
    const debouncedSearchTerm = useDebounce(searchTerm, 500);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        // Sync search term from URL on mount/change
        const params = new URLSearchParams(location.search);
        const query = params.get('search');
        if (query && query !== searchTerm) {
            setSearchTerm(query);
        }
    }, [location.search]);

    useEffect(() => {
        if (debouncedSearchTerm) {
            navigate(`/?search=${debouncedSearchTerm}`, { replace: true });
        } else {
            if (location.pathname === '/' && location.search.includes('search=')) {
                navigate('/', { replace: true });
            }
        }
    }, [debouncedSearchTerm, navigate]);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className={`flex items-center justify-between p-4 z-[100] w-full fixed top-0 transition-colors duration-300 ${isScrolled ? 'bg-black' : 'bg-transparent'}`}>
            <Link to="/" className="text-red-600 text-4xl font-bold cursor-pointer uppercase">
                NETFLIX
            </Link>

            {user ? (
                <div className="flex items-center gap-4">
                    {/* Search Input */}
                    <div className="flex items-center bg-black/50 border border-white rounded px-2 py-1">
                        <Search className="text-white w-5 h-5 mr-2" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="bg-transparent text-white focus:outline-none w-[120px] sm:w-[200px] placeholder-gray-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="text-white flex items-center gap-2 cursor-pointer group relative">
                        <User className="w-8 h-8 rounded p-1 bg-gray-600" />

                        {/* Dropdown */}
                        <div className="hidden group-hover:block absolute top-8 right-0 bg-black border border-gray-700 rounded shadow-lg p-2 w-32 z-50">
                            <p className="text-xs text-gray-400 p-2 truncate">{user.email}</p>
                            <hr className="border-gray-700 my-1" />
                            <button
                                onClick={handleLogout}
                                className="w-full text-left text-white flex items-center gap-2 hover:text-red-500 text-sm p-2"
                            >
                                <LogOut size={16} /> Logout
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="flex gap-4">
                    <Link to="/login" className="text-white bg-red-600 px-6 py-2 rounded cursor-pointer hover:bg-red-700 transition">Sign In</Link>
                </div>
            )}
        </div>
    );
};

export default Navbar;
