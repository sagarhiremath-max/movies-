import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Loader from '../components/Loader';
import { getMovieDetails } from '../services/omdbService';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            try {
                const data = await getMovieDetails(id);
                setMovie(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [id]);

    if (loading) {
        return (
            <div className="w-full h-screen bg-black flex items-center justify-center">
                <Loader />
            </div>
        );
    }

    if (error) {
        return (
            <div className="w-full h-screen bg-black text-white flex flex-col items-center justify-center">
                <p className="text-red-500 text-xl font-bold px-4 text-center">{error}</p>
                <Link to="/" className="mt-4 px-6 py-2 bg-red-600 rounded text-white hover:bg-red-700 transition">
                    Go Back
                </Link>
            </div>
        );
    }

    if (!movie) return null;

    return (
        <div className="relative w-full min-h-screen bg-black text-white overflow-hidden">
            <Navbar />

            {/* Background Image with Overlay */}
            <div className="absolute inset-0 w-full h-full">
                <div className="absolute inset-0 bg-black/80 z-[10] backdrop-blur-sm"></div>
                <img
                    className="w-full h-full object-cover"
                    src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/1200x800"}
                    alt={movie.Title}
                />
            </div>

            <div className="relative z-20 container mx-auto px-4 pt-24 md:pt-32 pb-12 flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 h-full">
                {/* Poster */}
                <div className="w-[200px] md:w-[300px] flex-shrink-0 rounded-lg overflow-hidden shadow-2xl border-2 border-gray-800 hover:scale-105 transition duration-500">
                    <img className="w-full h-full object-cover" src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"} alt={movie.Title} />
                </div>

                {/* Details */}
                <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6 max-w-4xl">
                    <h1 className="text-3xl md:text-5xl font-bold drop-shadow-lg">{movie.Title}</h1>

                    <div className="flex items-center gap-4 text-sm md:text-base text-gray-300">
                        <span className="border border-gray-500 px-2 py-0.5 rounded">{movie.Rated}</span>
                        <span>{movie.Year}</span>
                        <span>{movie.Runtime}</span>
                        <span className="text-yellow-400 font-bold">IMDb {movie.imdbRating}</span>
                    </div>

                    <div className="flex flex-wrap justify-center md:justify-start gap-2">
                        {movie.Genre.split(', ').map((g) => (
                            <span key={g} className="px-3 py-1 bg-gradient-to-r from-red-600 to-red-800 rounded-full text-xs font-semibold shadow-md">{g}</span>
                        ))}
                    </div>

                    <p className="text-gray-200 text-base md:text-lg leading-relaxed max-w-2xl bg-black/30 p-4 rounded-lg">
                        {movie.Plot}
                    </p>

                    <div className="space-y-2 text-sm md:text-base text-gray-300 w-full bg-black/20 p-4 rounded-lg border border-gray-800">
                        <p><span className="text-white font-bold ml-1">Director:</span> {movie.Director}</p>
                        <p><span className="text-white font-bold ml-1">Cast:</span> {movie.Actors}</p>
                        <p><span className="text-white font-bold ml-1">Box Office:</span> {movie.BoxOffice}</p>
                    </div>

                    <div className="flex gap-4 pt-4 w-full justify-center md:justify-start">
                        <button className="bg-white text-black px-8 py-3 font-bold hover:bg-gray-200 transition rounded flex items-center gap-2">
                            <span>Play</span>
                        </button>
                        <Link to="/" className="px-8 py-3 border border-white hover:bg-white/20 transition rounded text-white font-bold">
                            Back
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default MovieDetails;
