import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import MovieRow from './components/MovieRow.jsx';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;
const BASE_URL = 'https://www.omdbapi.com/';

const DEFAULT_SEARCH = 'avengers';

function App() {
  const [movies, setMovies] = useState([]);
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [searchTerm, setSearchTerm] = useState(DEFAULT_SEARCH);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [noResults, setNoResults] = useState(false);

  useEffect(() => {
    if (!API_KEY) {
      setError('Missing OMDb API key. Please set VITE_OMDB_API_KEY in your .env file.');
      return;
    }
  }, []);

  useEffect(() => {
    if (!API_KEY) return;

    const controller = new AbortController();

    async function fetchMovies(query) {
      try {
        setIsLoading(true);
        setError('');
        setNoResults(false);

        const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(query)}&type=movie`;
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error('Failed to fetch movies');
        }

        const data = await response.json();

        if (data.Response === 'False') {
          setMovies([]);
          setNoResults(true);
          setError(data.Error || 'No movies found.');
          return;
        }

        setMovies(data.Search || []);
        setFeaturedMovie((prev) => prev || data.Search?.[0] || null);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message || 'Something went wrong while fetching movies.');
      } finally {
        setIsLoading(false);
      }
    }

    const debounceId = setTimeout(() => {
      if (searchTerm.trim()) {
        fetchMovies(searchTerm.trim());
      }
    }, 500);

    return () => {
      controller.abort();
      clearTimeout(debounceId);
    };
  }, [searchTerm]);

  useEffect(() => {
    if (!API_KEY) return;
    if (featuredMovie) return;

    async function fetchFeatured() {
      try {
        const url = `${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(DEFAULT_SEARCH)}&type=movie`;
        const response = await fetch(url);
        if (!response.ok) return;
        const data = await response.json();
        if (data.Response === 'True' && data.Search?.length) {
          setFeaturedMovie(data.Search[0]);
        }
      } catch {
        // silent fail for featured movie
      }
    }

    fetchFeatured();
  }, [featuredMovie]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar searchTerm={searchTerm} onSearchChange={handleSearchChange} />
      <main className="pb-16">
        <Hero
          movie={featuredMovie}
          isLoading={isLoading}
          error={error}
        />

        <section className="px-4 sm:px-8 mt-8 space-y-4">
          {isLoading && (
            <p className="text-center text-neutral-400 text-sm sm:text-base">Loading movies...</p>
          )}

          {error && !isLoading && (
            <p className="text-center text-red-500 text-sm sm:text-base">{error}</p>
          )}

          {noResults && !isLoading && !error && (
            <p className="text-center text-neutral-400 text-sm sm:text-base">No movies found.</p>
          )}

          {!isLoading && movies.length > 0 && (
            <MovieRow title="Popular Movies" movies={movies} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;

