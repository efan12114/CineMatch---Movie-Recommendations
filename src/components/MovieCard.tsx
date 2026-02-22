import { Link } from 'react-router-dom';
import { Star, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { Movie } from '../types';
import { useFavorites } from '../context/FavoritesContext';
import { cn } from '../lib/utils';

interface MovieCardProps {
  movie: Movie;
  [key: string]: any;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(movie.id);

  const toggleFavorite = (e: any) => {
    e.preventDefault();
    e.stopPropagation();
    if (favorite) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
  };

  const getImageUrl = (path: string | null, width: string = 'w500') => {
    if (!path) return 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=80';
    if (path.startsWith('http')) return path;
    return `https://image.tmdb.org/t/p/${width}${path}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="group relative bg-[#151515] rounded-2xl overflow-hidden border border-white/5 hover:border-emerald-500/30 transition-all duration-300 shadow-xl"
    >
      <Link to={`/movie/${movie.id}`}>
        <div className="aspect-[2/3] relative overflow-hidden">
          <img
            src={getImageUrl(movie.poster_path)}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <button
            onClick={toggleFavorite}
            className={cn(
              "absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 z-10",
              favorite ? "bg-emerald-500 text-black" : "bg-black/40 text-white hover:bg-white/20"
            )}
          >
            <Heart size={18} fill={favorite ? "currentColor" : "none"} />
          </button>

          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg">
              <Star className="text-yellow-400 fill-yellow-400" size={14} />
              <span className="text-xs font-bold">{movie.vote_average.toFixed(1)}</span>
            </div>
          </div>
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-sm line-clamp-1 group-hover:text-emerald-400 transition-colors">
            {movie.title}
          </h3>
          <p className="text-white/40 text-xs mt-1">
            {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
