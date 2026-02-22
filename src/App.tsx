import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Favorites from './pages/Favorites';

export default function App() {
  return (
    <FavoritesProvider>
      <Router>
        <div className="min-h-screen">
          <Navbar />
          <main className="max-w-7xl mx-auto px-6 pt-24 pb-12">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/movie/:id" element={<MovieDetails />} />
              <Route path="/favorites" element={<Favorites />} />
            </Routes>
          </main>
          
          <footer className="border-t border-white/5 py-12 mt-12">
            <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-white/40 text-sm">
              <p>© 2026 CineMatch. Powered by TMDB API.</p>
              <div className="flex gap-8">
                <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-emerald-400 transition-colors">Contact</a>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </FavoritesProvider>
  );
}
