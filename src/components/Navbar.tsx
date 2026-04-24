import { Link, useLocation } from 'react-router-dom';
import { Sparkles, Library, Moon, Sun } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLocalStorage } from '../hooks/useLocalStorage';

export function Navbar() {
  const location = useLocation();
  const [theme, setTheme] = useLocalStorage<'dark' | 'light'>('theme', 'dark');

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/50 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white group">
          <Sparkles className="h-6 w-6 text-purple-400 group-hover:text-purple-300 transition-colors" />
          <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            Magic Cards
          </span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className={cn(
              'text-sm font-medium transition-colors hover:text-purple-400',
              location.pathname === '/' ? 'text-purple-400' : 'text-gray-300'
            )}
          >
            Generator
          </Link>
          <Link
            to="/library"
            className={cn(
              'flex items-center gap-2 text-sm font-medium transition-colors hover:text-purple-400',
              location.pathname === '/library' ? 'text-purple-400' : 'text-gray-300'
            )}
          >
            <Library className="h-4 w-4" />
            Library
          </Link>
          <button
            onClick={toggleTheme}
            className="rounded-full p-2 text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
