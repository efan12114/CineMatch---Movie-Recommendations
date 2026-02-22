import { motion } from 'motion/react';
import { Heart, Film } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import MovieCard from '../components/MovieCard';

export default function Favorites() {
  const { favorites } = useFavorites();

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-4xl font-display font-bold tracking-tight mb-2">
          Your <span className="text-emerald-500 italic">Favorites</span>
        </h1>
        <p className="text-white/60">Movies you've saved to watch later.</p>
      </header>

      {favorites.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {favorites.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center py-20 text-center space-y-6 glass rounded-3xl"
        >
          <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center">
            <Heart className="text-emerald-500/40" size={40} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">No favorites yet</h2>
            <p className="text-white/60 max-w-sm mx-auto">
              Start exploring movies and click the heart icon to save them to your personal list.
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-emerald-500 text-black px-6 py-3 rounded-xl font-bold hover:bg-emerald-400 transition-colors"
          >
            <Film size={20} />
            Browse Movies
          </Link>
        </motion.div>
      )}
    </div>
  );
}
