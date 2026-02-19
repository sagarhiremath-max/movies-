import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
    return (
        <div className="w-[160px] sm:w-[200px] md:w-[240px] inline-block cursor-pointer relative p-2 transition-transform duration-300 hover:scale-105 z-0 hover:z-10">
            <Link to={`/movie/${movie.imdbID}`}>
                <img
                    className="w-full h-[240px] sm:h-[300px] md:h-[360px] object-cover rounded-md shadow-lg"
                    src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"}
                    alt={movie.Title}
                    loading="lazy"
                />
                <div className="absolute inset-0 top-0 left-0 w-full h-full hover:bg-black/60 opacity-0 hover:opacity-100 text-white flex flex-col justify-center items-center transition-opacity duration-300 rounded-md p-2">
                    <p className="font-bold text-xs md:text-sm text-center mb-1">{movie.Title}</p>
                    <p className="text-xs text-gray-300">{movie.Year}</p>
                </div>
            </Link>
        </div>
    );
};

export default MovieCard;
