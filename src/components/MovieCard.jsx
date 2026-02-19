import React from 'react';

function MovieCard({ movie }) {
  const poster =
    movie.Poster && movie.Poster !== 'N/A'
      ? movie.Poster
      : 'https://via.placeholder.com/300x450/000000/FFFFFF?text=No+Image';

  return (
    <article className="group min-w-[140px] sm:min-w-[180px] max-w-[200px] rounded-md overflow-hidden bg-neutral-900/80 border border-neutral-800/70 shadow-[0_15px_40px_rgba(0,0,0,0.9)] hover:shadow-[0_0_35px_rgba(248,113,113,0.6)] transform hover:scale-[1.06] transition duration-300 ease-out cursor-pointer">
      <div className="relative aspect-[2/3] overflow-hidden">
        <img
          src={poster}
          alt={movie.Title}
          className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-110 group-hover:rotate-[0.5deg]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-70 group-hover:opacity-40 transition" />
      </div>
      <div className="px-2.5 sm:px-3 pt-2 pb-3 space-y-1.5">
        <h3 className="text-xs sm:text-sm font-semibold line-clamp-2">
          {movie.Title}
        </h3>
        <p className="text-[10px] sm:text-xs text-neutral-400">
          {movie.Year || 'N/A'}
        </p>
      </div>
    </article>
  );
}

export default MovieCard;

