import React, { useRef } from 'react';
import Loader from './Loader';
import MovieCard from './MovieCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const MovieRow = ({ title, movies, loading, error }) => {
    const slider = useRef();

    const handleLeft = () => {
        slider.current.scrollLeft -= 500;
    };
    const handleRight = () => {
        slider.current.scrollLeft += 500;
    };

    // If we have an error or loading, handle it gracefully
    // Or just pass error/loading to the component.

    return (
        <div className="relative p-2 md:p-8">
            <h2 className="text-white font-bold md:text-xl p-4">{title}</h2>

            {loading && (
                <div className="pl-4">
                    <Loader />
                </div>
            )}

            {error && (
                <p className="pl-4 text-red-500 font-medium">Error: {error}</p>
            )}

            {!loading && !error && (!movies || movies.length === 0) && (
                <p className="pl-4 text-gray-500">No movies found.</p>
            )}

            {!loading && !error && movies && movies.length > 0 && (
                <div className="relative group w-full">
                    <ChevronLeft
                        size={40}
                        className="bg-white left-0 rounded-full absolute opacity-50 hover:opacity-100 cursor-pointer z-30 hidden group-hover:block text-black top-0 bottom-0 m-auto h-12 w-12 p-2"
                        onClick={handleLeft}
                    />
                    <div
                        id={'slider'}
                        ref={slider}
                        className="w-full h-full overflow-x-scroll whitespace-nowrap scroll-smooth scrollbar-hide no-scrollbar relative pl-4 pr-12"
                    >
                        {movies.map((movie) => (
                            <MovieCard key={movie.imdbID} movie={movie} />
                        ))}
                    </div>
                    <ChevronRight
                        size={40}
                        className="bg-white right-0 rounded-full absolute opacity-50 hover:opacity-100 cursor-pointer z-30 hidden group-hover:block text-black top-0 bottom-0 m-auto h-12 w-12 p-2"
                        onClick={handleRight}
                    />
                </div>
            )}
        </div>
    );
};

export default MovieRow;
