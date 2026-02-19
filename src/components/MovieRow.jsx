import React, { useEffect, useState, useRef } from 'react';
import { fetchMovies } from '../services/omdbApi';
import MovieCard from './MovieCard';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const MovieRow = ({ title, fetchQuery }) => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const rowRef = useRef(null);

    const scrollLeft = () => {
        if (rowRef.current) {
            rowRef.current.scrollBy({ left: -300, behavior: 'smooth' });
        }
    };

    const scrollRight = () => {
        if (rowRef.current) {
            rowRef.current.scrollBy({ left: 300, behavior: 'smooth' });
        }
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await fetchMovies(fetchQuery);
                setMovies(data);
                setLoading(false);
            } catch (error) {
                console.error('Failed to fetch movies', error);
                setLoading(false);
            }
        };

        fetchData();
    }, [fetchQuery]);

    if (loading) return <div className="p-4 text-white">Loading...</div>;
    if (!movies.length) return null;

    return (
        <div className="md:px-8 bg-netflix-black text-white py-4 relative group">
            <h2 className="text-xl md:text-2xl font-bold mb-4 px-4 md:px-0 text-white hover:text-red-600 transition duration-300 cursor-pointer">{title}</h2>

            <div
                className="flex items-center space-x-4 overflow-x-scroll scrollbar-hide scroll-smooth relative"
                ref={rowRef}
            >
                {movies.map((movie) => (
                    <MovieCard key={movie.imdbID} movie={movie} />
                ))}
            </div>

            <div className="absolute top-0 bottom-0 left-0 w-12 bg-black/50 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70 cursor-pointer" onClick={scrollLeft}>
                <FaChevronLeft className="text-white text-3xl" />
            </div>
            <div className="absolute top-0 bottom-0 right-0 w-12 bg-black/50 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/70 cursor-pointer" onClick={scrollRight}>
                <FaChevronRight className="text-white text-3xl" />
            </div>
        </div>
    );
};

export default MovieRow;
