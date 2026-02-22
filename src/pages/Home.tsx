import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Loader2, Search as SearchIcon, X } from 'lucide-react';
import { Movie } from '../types';
import MovieCard from '../components/MovieCard';

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState(false);

  const fetchMovies = async (query?: string) => {
    setLoading(true);
    setError(null);
    try {
      const url = query 
        ? `/api/movies/search?query=${encodeURIComponent(query)}`
        : '/api/movies/trending';
      
      const res = await fetch(url);
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `Error ${res.status}: ${res.statusText}`);
      }
      const data = await res.json();
      setMovies(data.results || []);
      setIsSearching(!!query);
      setIsDemoMode(!!data.is_demo);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleSearch = (e: any) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      fetchMovies(searchQuery);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    fetchMovies();
  };

  if (loading && movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <Loader2 className="animate-spin text-emerald-500" size={48} />
        <p className="text-white/60 animate-pulse">Discovering films...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6">
          <span className="text-red-500 text-3xl font-bold">!</span>
        </div>
        <h2 className="text-2xl font-bold mb-3">Unable to load movies</h2>
        <p className="text-white/60 max-w-md mb-8">{error}</p>
        <div id="setup-guide" className="bg-white/5 p-6 rounded-2xl border border-white/10 text-left max-w-md">
          <h3 className="font-bold mb-2 text-sm uppercase tracking-wider text-emerald-500">How to fix this:</h3>
          <ol className="text-sm text-white/70 space-y-2 list-decimal ml-4">
            <li>Go to <a href="https://www.themoviedb.org/settings/api" target="_blank" className="text-emerald-400 hover:underline">TMDB API Settings</a> and get your API Key.</li>
            <li>In this app, open the <b>Secrets</b> panel in the bottom left.</li>
            <li>Add a new secret with the key <code>TMDB_API_KEY</code> and paste your API key as the value.</li>
            <li>Refresh the page.</li>
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {isDemoMode && !error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-black">
              <TrendingUp size={18} />
            </div>
            <div>
              <p className="font-bold text-sm">Demo Mode Active</p>
              <p className="text-xs text-white/60">Showing sample movies. Add a TMDB API Key in Secrets for real-time data.</p>
            </div>
          </div>
          <button 
            onClick={() => {
              const el = document.getElementById('setup-guide');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-xs font-bold uppercase tracking-wider text-emerald-500 hover:text-emerald-400 transition-colors"
          >
            Setup Guide
          </button>
        </motion.div>
      )}

      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-display font-bold tracking-tight mb-2">
            {isSearching ? 'Search' : 'Trending'} <span className="text-emerald-500 italic">{isSearching ? 'Results' : 'Now'}</span>
          </h1>
          <p className="text-white/60">
            {isSearching 
              ? `Showing results for "${searchQuery}"` 
              : 'The most popular movies being watched today.'}
          </p>
        </div>

        <form onSubmit={handleSearch} className="relative w-full md:w-96 group">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-emerald-500 transition-colors" size={20} />
          <input
            type="text"
            placeholder="Search for movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-12 focus:outline-none focus:border-emerald-500/50 focus:bg-white/10 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          )}
        </form>
      </header>

      {movies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 bg-white/5 rounded-3xl border border-white/10 text-center space-y-4">
          <p className="text-white/40">No movies found {isSearching ? `for "${searchQuery}"` : 'at the moment'}.</p>
          {isSearching && (
            <button onClick={clearSearch} className="text-emerald-500 hover:underline">
              Clear search and show trending
            </button>
          )}
        </div>
      )}
    </div>
  );
}
