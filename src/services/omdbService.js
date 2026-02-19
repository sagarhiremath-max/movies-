import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

const api = axios.create({
    baseURL: BASE_URL,
});

export const searchMovies = async (query) => {
    try {
        const response = await api.get('', {
            params: {
                apikey: API_KEY,
                s: query,
                type: 'movie',
            },
        });

        if (response.data.Response === 'False') {
            throw new Error(response.data.Error);
        }

        return response.data.Search;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.Error || 'Server Error');
        }
        throw error;
    }
};

export const getMovieDetails = async (id) => {
    try {
        const response = await api.get('', {
            params: {
                apikey: API_KEY,
                i: id,
                plot: 'full',
            },
        });

        if (response.data.Response === 'False') {
            throw new Error(response.data.Error);
        }

        return response.data;
    } catch (error) {
        if (error.response) {
            throw new Error(error.response.data.Error || 'Server Error');
        }
        throw error;
    }
};
