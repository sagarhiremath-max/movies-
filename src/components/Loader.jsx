import React from 'react';

const Loader = () => {
    return (
        <div className="flex items-center justify-center p-4 h-full w-full">
            <div className="w-12 h-12 rounded-full border-4 border-red-800 border-t-netflix-red animate-spin shadow-lg"></div>
        </div>
    );
};

export default Loader;
