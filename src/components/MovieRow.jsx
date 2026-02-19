import React from 'react';
import MovieCard from './MovieCard.jsx';

function MovieRow({ title, movies }) {
  if (!movies || movies.length === 0) return null;

  return (
    <section className="space-y-3">
      <h2 className="text-lg sm:text-xl font-semibold tracking-tight px-1">
        {title}
      </h2>
      <div className="relative">
        <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-neutral-700/70 scrollbar-track-transparent">
          {movies.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default MovieRow;

