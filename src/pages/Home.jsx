import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import { searchMovies } from '../services/omdbService';

const Home = () => {
    const [searchResults, setSearchResults] = useState([]);
    const [marvelMovies, setMarvelMovies] = useState([]);
    const [starWarsMovies, setStarWarsMovies] = useState([]);
    const [harryPotterMovies, setHarryPotterMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const location = useLocation();
    const query = new URLSearchParams(location.search).get('search');

    useEffect(() => {
        const fetchDefaults = async () => {
            try {
                // Fetch default categories concurrently
                const [marvel, starWars, harry] = await Promise.all([
                    searchMovies('Avengers'),
                    searchMovies('Star Wars'),
                    searchMovies('Harry Potter')
                ]);
                setMarvelMovies(marvel || []);
                setStarWarsMovies(starWars || []);
                setHarryPotterMovies(harry || []);
            } catch (err) {
                console.error("Failed to fetch defaults", err);
            }
        };

        fetchDefaults();
    }, []);

    useEffect(() => {
        if (query) {
            const fetchSearch = async () => {
                setLoading(true);
                setError('');
                try {
                    const res = await searchMovies(query);
                    setSearchResults(res || []);
                } catch (err) {
                    setError("No results found.");
                    setSearchResults([]);
                } finally {
                    setLoading(false);
                }
            };
            fetchSearch();
        } else {
            setSearchResults([]);
            setError('');
        }
    }, [query]);

    // Select a random movie for Hero Banner
    const heroMovie = marvelMovies.length > 0
        ? marvelMovies[Math.floor(Math.random() * marvelMovies.length)]
        : null;

    return (
        <>
            <Navbar />

            {/* Hero Banner - Only show if no search and we have data */}
            {!query && heroMovie && (
                <div className="w-full h-[550px] text-white mb-4">
                    <div className="w-full h-full relative">
                        <div className="absolute w-full h-[550px] bg-gradient-to-r from-black via-black/50 to-transparent"></div>
                        <div className="absolute w-full h-[550px] bg-gradient-to-t from-[#141414] via-transparent to-transparent"></div>

                        <img
                            className="w-full h-full object-cover"
                            src={heroMovie.Poster !== 'N/A' ? heroMovie.Poster : ''}
                            alt={heroMovie.Title}
                        />

                        <div className="absolute w-full top-[30%] p-4 md:p-8 space-y-4">
                            <h1 className="text-3xl md:text-5xl font-bold">{heroMovie.Title}</h1>
                            <div className="flex space-x-4 my-4">
                                <button className="bg-white text-black py-2 px-8 font-bold rounded hover:bg-gray-200 transition">Play</button>
                                <button className="bg-gray-500/70 text-white py-2 px-8 font-bold rounded hover:bg-gray-500/90 transition">More Info</button>
                            </div>
                            <p className="text-gray-300 text-sm block">Released: {heroMovie.Year}</p>
                            <p className="text-gray-300 w-full md:max-w-[70%] lg:max-w-[50%] xl:max-w-[35%]">
                                {heroMovie.Type === 'movie' ? 'Movie' : 'Series'} • {heroMovie.imdbID}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Content Rows */}
            <div className={`pb-10 ${query ? 'pt-24' : ''}`}>
                {query ? (
                    <MovieRow title={`Results for "${query}"`} movies={searchResults} loading={loading} error={error} />
                ) : (
                    <>
                        <MovieRow title="Marvel Universe" movies={marvelMovies} />
                        <MovieRow title="Star Wars" movies={starWarsMovies} />
                        <MovieRow title="Harry Potter Collection" movies={harryPotterMovies} />
                    </>
                )}
            </div>
        </>
    );
};

export default Home;
