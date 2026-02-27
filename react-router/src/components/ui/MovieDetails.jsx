import React from "react";
import { useLoaderData, Link } from "react-router-dom";

const MovieDetails = () => {
  const movie = useLoaderData();

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <Link
        to="/movie"
        className="text-blue-400 hover:underline mb-6 inline-block"
      >
        ← Back to Movies
      </Link>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Poster */}
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Image"
          }
          alt={movie.Title}
          className="w-72 rounded-xl shadow-lg"
        />

        {/* Details */}
        <div>
          <h1 className="text-4xl font-bold">{movie.Title}</h1>

          <p className="text-zinc-400 mt-2">
            📅 {movie.Year} • ⏱ {movie.Runtime} • 🎭 {movie.Genre}
          </p>

          <p className="mt-6 max-w-2xl leading-relaxed">
            {movie.Plot}
          </p>

          <div className="mt-6 space-y-2">
            <p>⭐ IMDb Rating: <strong>{movie.imdbRating}</strong></p>
            <p>🎬 Director: {movie.Director}</p>
            <p>📝 Writer: {movie.Writer}</p>
            <p>🎭 Actors: {movie.Actors}</p>
            <p>🌍 Language: {movie.Language}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
