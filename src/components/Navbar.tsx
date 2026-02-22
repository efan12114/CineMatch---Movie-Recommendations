import { Link, useLocation } from 'react-router-dom';
import { Film, Heart, TrendingUp, Search } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: 'Trending', path: '/', icon: TrendingUp },
    { name: 'Favorites', path: '/favorites', icon: Heart },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass h-16 flex items-center px-6">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Film className="text-black" size={24} />
          </div>
          <span className="font-display text-2xl font-bold tracking-tight">CineMatch</span>
        </Link>

        <div className="flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors hover:text-emerald-400",
                location.pathname === item.path ? "text-emerald-400" : "text-white/60"
              )}
            >
              <item.icon size={18} />
              <span className="hidden sm:inline">{item.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
