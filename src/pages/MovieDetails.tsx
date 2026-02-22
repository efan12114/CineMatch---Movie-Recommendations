import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, Clock, Calendar, ChevronLeft, Heart, Loader2, Play } from 'lucide-react';
import { Movie } from '../types';
import { useFavorites } from '../context/FavoritesContext';
import { cn } from '../lib/utils';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await fetch(`/api/movies/${id}`);
        if (!res.ok) {
          const errorData = await res.json().catch(() => ({}));
          throw new Error(errorData.error || `Error ${res.status}: ${res.statusText}`);
        }
        const data = await res.json();
        setMovie(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-emerald-500" size={48} />
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Movie not found</h2>
        <Link to="/" className="text-emerald-500 hover:underline">Back to Home</Link>
      </div>
    );
  }

  const getImageUrl = (path: string | null, width: string = 'original') => {
    if (!path) return 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1920&q=80';
    if (path.startsWith('http')) return path;
    return `https://image.tmdb.org/t/p/${width}${path}`;
  };

  const favorite = isFavorite(movie.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative -mt-8"
    >
      {/* Hero Backdrop */}
      <div className="absolute top-0 left-0 right-0 h-[70vh] overflow-hidden -z-10">
        <img
          src={getImageUrl(movie.backdrop_path)}
          alt={movie.title}
          className="w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-12">
        <Link to="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8">
          <ChevronLeft size={20} />
          <span>Back to Browse</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-[350px_1fr] gap-12 items-start">
          {/* Poster */}
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl overflow-hidden shadow-2xl border border-white/10"
          >
            <img
              src={getImageUrl(movie.poster_path, 'w500')}
              alt={movie.title}
              className="w-full h-auto"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Info */}
          <div className="space-y-8">
            <div>
              <motion.h1 
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="text-5xl md:text-7xl font-display font-bold tracking-tight mb-4"
              >
                {movie.title}
              </motion.h1>
              {movie.tagline && (
                <p className="text-emerald-400 text-xl italic font-medium mb-6">{movie.tagline}</p>
              )}
              
              <div className="flex flex-wrap items-center gap-6 text-white/60">
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-400 fill-yellow-400" size={20} />
                  <span className="text-white font-bold text-lg">{movie.vote_average.toFixed(1)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={20} />
                  <span>{movie.runtime} min</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar size={20} />
                  <span>{new Date(movie.release_date).getFullYear()}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {movie.genres?.map((genre) => (
                <span key={genre.id} className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium">
                  {genre.name}
                </span>
              ))}
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold">Overview</h2>
              <p className="text-lg text-white/70 leading-relaxed max-w-3xl">
                {movie.overview}
              </p>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <button className="flex items-center gap-2 bg-emerald-500 text-black px-8 py-4 rounded-2xl font-bold hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/20">
                <Play size={20} fill="currentColor" />
                Watch Trailer
              </button>
              <button
                onClick={() => favorite ? removeFavorite(movie.id) : addFavorite(movie)}
                className={cn(
                  "flex items-center gap-2 px-8 py-4 rounded-2xl font-bold border transition-all duration-300",
                  favorite 
                    ? "bg-red-500/10 border-red-500/50 text-red-500" 
                    : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                )}
              >
                <Heart size={20} fill={favorite ? "currentColor" : "none"} />
                {favorite ? "Saved to Favorites" : "Add to Favorites"}
              </button>
            </div>

            {/* Cast */}
            {movie.credits?.cast && movie.credits.cast.length > 0 && (
              <div className="space-y-6 pt-8">
                <h2 className="text-2xl font-bold">Top Cast</h2>
                <div className="flex gap-6 overflow-x-auto pb-6 no-scrollbar">
                  {movie.credits.cast.slice(0, 6).map((person) => (
                    <div key={person.id} className="flex-shrink-0 w-32 text-center group">
                      <div className="w-32 h-32 rounded-2xl overflow-hidden mb-3 border border-white/10 group-hover:border-emerald-500/50 transition-colors">
                        <img
                          src={person.profile_path ? `https://image.tmdb.org/t/p/w185${person.profile_path}` : 'https://picsum.photos/200/200?grayscale'}
                          alt={person.name}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <p className="font-semibold text-sm line-clamp-1">{person.name}</p>
                      <p className="text-white/40 text-xs line-clamp-1">{person.character}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
