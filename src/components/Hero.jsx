import React from 'react';

function Hero({ movie, isLoading, error }) {
  const hasImage = movie && movie.Poster && movie.Poster !== 'N/A';

  const backgroundStyle = hasImage
    ? {
        backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.95), rgba(0,0,0,0.7), rgba(0,0,0,0.3)), url(${movie.Poster})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
      }
    : {
        backgroundImage:
          'radial-gradient(circle at top, rgba(248,113,113,0.35), transparent 55%), radial-gradient(circle at bottom, rgba(15,23,42,1), black)',
      };

  return (
    <section
      className="relative h-[75vh] sm:h-[80vh] w-full text-white pt-16 sm:pt-20 overflow-hidden"
      style={backgroundStyle}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

      <div className="relative h-full flex items-center">
        <div className="max-w-2xl px-4 sm:px-12 space-y-4 sm:space-y-6">
          <p className="uppercase tracking-[0.25em] text-[10px] sm:text-xs text-red-400">
            MovieFlix Original
          </p>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight drop-shadow-[0_10px_35px_rgba(0,0,0,0.9)]">
            {movie?.Title || 'Discover Your Next Favorite Movie'}
          </h1>

          <p className="text-sm sm:text-base text-neutral-200 max-w-xl leading-relaxed line-clamp-4">
            {movie
              ? `Released in ${movie.Year}. Dive into the cinematic universe of ${movie.Title}, and explore more titles like it on MovieFlix.`
              : 'Stream a vast collection of movies from classics to the latest blockbusters. Search, explore, and get lost in stories from around the world.'}
          </p>

          {movie && (
            <p className="text-xs sm:text-sm text-neutral-300">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                {movie.Type === 'movie' ? 'Movie' : 'Title'} • {movie.Year}
              </span>
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button className="inline-flex items-center gap-2 rounded-md bg-white text-black px-4 sm:px-6 py-2 text-xs sm:text-sm font-semibold shadow-lg hover:bg-neutral-200 hover:shadow-red-500/40 hover:shadow-xl active:scale-95 transition">
              <span className="text-lg leading-none">▶</span>
              Play
            </button>
            <button className="inline-flex items-center gap-2 rounded-md bg-neutral-700/80 text-white px-4 sm:px-6 py-2 text-xs sm:text-sm font-semibold hover:bg-neutral-600/90 hover:shadow-lg hover:shadow-red-500/30 active:scale-95 transition">
              More Info
            </button>
          </div>

          {(isLoading || error) && (
            <div className="pt-2">
              {isLoading && !error && (
                <p className="text-xs sm:text-sm text-neutral-300">Fetching movies...</p>
              )}
              {error && (
                <p className="text-xs sm:text-sm text-red-400">
                  {error}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Hero;

