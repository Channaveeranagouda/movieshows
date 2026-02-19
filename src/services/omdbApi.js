import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = import.meta.env.VITE_OMDB_BASE_URL;

const omdbClient = axios.create({
    baseURL: BASE_URL,
});

export const fetchMovies = async (searchQuery) => {
    try {
        const response = await omdbClient.get('', {
            params: {
                apikey: API_KEY,
                s: searchQuery,
            },
        });

        if (response.data.Error) {
            throw new Error(response.data.Error);
        }

        return response.data.Search || [];
    } catch (error) {
        console.error('Error fetching movies:', error);
        return [];
    }
};

export const getMovieDetails = async (imdbID) => {
    try {
        const response = await omdbClient.get('', {
            params: {
                apikey: API_KEY,
                i: imdbID,
                plot: 'full',
            },
        });

        if (response.data.Error) {
            throw new Error(response.data.Error);
        }

        return response.data;
    } catch (error) {
        console.error('Error fetching movie details:', error);
        return null;
    }
};
