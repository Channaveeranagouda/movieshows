import React, { useState } from 'react';

const MovieCard = ({ movie }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            className="inline-block relative cursor-pointer px-2 transition-transform duration-300 transform md:hover:scale-110 min-w-[200px]"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <img
                src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/200x300"}
                alt={movie.Title}
                className="rounded-md w-full h-[300px] object-cover"
            />

            {isHovered && (
                <div className="absolute top-0 left-0 w-full h-full bg-black/80 rounded-md p-4 flex flex-col justify-end opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-white text-sm font-bold truncate">{movie.Title}</h3>
                    <div className="flex justify-between items-center text-xs text-gray-400 mt-1">
                        <span>{movie.Year}</span>
                        <span className="border border-gray-500 px-1 rounded">{movie.Type.toUpperCase()}</span>
                    </div>
                    <div className="flex mt-2 space-x-2">
                        <button className="bg-white text-black text-xs font-bold py-1 px-3 rounded hover:bg-gray-200 flex-1">
                            Play
                        </button>
                        <button className="border border-white text-white text-xs font-bold py-1 px-3 rounded hover:bg-white/20 flex-1">
                            +
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MovieCard;
