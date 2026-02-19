import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import MovieRow from '../components/MovieRow';
import { fetchMovies } from '../services/omdbApi';

const Dashboard = () => {
    const [featuredMovie, setFeaturedMovie] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadFeatured = async () => {
            const movies = await fetchMovies('avengers');
            if (movies && movies.length > 0) {
                setFeaturedMovie(movies[0]); // Just pick the first one for hero
            }
            setLoading(false);
        };
        loadFeatured();
    }, []);

    if (loading) return <div className="bg-netflix-black text-white h-screen flex justify-center items-center">Loading...</div>;

    return (
        <div className="bg-black min-h-screen text-white">
            <Navbar />

            {/* Hero Section */}
            {featuredMovie && (
                <div
                    className="relative text-white object-cover h-[550px] w-full"
                    style={{
                        backgroundSize: 'cover',
                        backgroundImage: `url("${featuredMovie.Poster.replace("SX300", "SX1920")}" || "${featuredMovie.Poster}")`,
                        backgroundPosition: 'center center',
                    }}
                >
                    <div className="absolute w-full h-[550px] bg-gradient-to-r from-black via-black/50 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 md:left-12 space-y-4 max-w-xl">
                        <h1 className="text-3xl md:text-5xl font-bold">{featuredMovie.Title}</h1>
                        <div className="flex space-x-4 text-sm text-gray-300">
                            <span>{featuredMovie.Year}</span>
                            <span className="border border-white/40 px-2 rounded uppercase text-xs">{featuredMovie.Type}</span>
                        </div>
                        <p className="text-gray-300 text-sm md:text-base line-clamp-3">
                            {/* OMDB Search result doesn't have plot, would need detailed fetch. Using placeholder text for now or just title repetition */}
                            Watch the exciting adventures of {featuredMovie.Title}. A thrilling experience awaits you.
                        </p>
                        <div className="flex space-x-3 mt-4">
                            <button className="bg-white text-black font-bold py-2 px-8 rounded hover:bg-opacity-80 transition flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                Play
                            </button>
                            <button className="bg-gray-500/70 text-white font-bold py-2 px-8 rounded hover:bg-gray-500/50 transition flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                More Info
                            </button>
                        </div>
                    </div>
                    <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-black to-transparent" />
                </div>
            )}

            {/* Movie Rows */}
            <div className="px-4 md:px-12 -mt-24 relative z-20 space-y-8 pb-12">
                <MovieRow title="Trending Now" fetchQuery="avengers" />
                <MovieRow title="Action Thrillers" fetchQuery="fast" />
                <MovieRow title="Dramatic Hits" fetchQuery="love" />
                <MovieRow title="Dark & Suspenseful" fetchQuery="dark" />
                <MovieRow title="Comedies" fetchQuery="funny" />
            </div>
        </div>
    );
};

export default Dashboard;
