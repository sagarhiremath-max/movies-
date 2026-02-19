import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="w-full h-screen text-white flex flex-col items-center justify-center p-4">
            <h1 className="text-4xl text-red-600 font-bold mb-4">404 - Page Not Found</h1>
            <p className="text-xl mb-8">The page you are looking for does not exist.</p>
            <Link to="/" className="px-6 py-2 bg-red-600 rounded text-white hover:bg-red-700 transition">
                Go Home
            </Link>
        </div>
    );
};

export default NotFound;
