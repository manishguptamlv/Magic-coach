import { useState } from 'react';
import { motion } from 'framer-motion';
import { Library as LibraryIcon, Bookmark } from 'lucide-react';
import { TrickGrid } from '../components/TrickGrid';
import { PREPOPULATED_TRICKS } from '../data/tricks';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { MagicTrick } from '../types';

export function Library() {
  const [favorites] = useLocalStorage<MagicTrick[]>('favorites', []);
  const [view, setView] = useState<'all' | 'favorites'>('all');

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center px-4 py-12 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[128px] -z-10" />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-2xl border border-white/10 mb-6 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
          <LibraryIcon className="h-8 w-8 text-indigo-400" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Magic <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-600">Library</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8">
          Explore our collection of classic illusions and mind-bending tricks.
        </p>

        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setView('all')}
            className={`px-6 py-2.5 rounded-xl font-medium transition-all ${
              view === 'all'
                ? 'bg-white/10 text-white border border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.1)]'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            All Tricks
          </button>
          <button
            onClick={() => setView('favorites')}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-medium transition-all ${
              view === 'favorites'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.2)]'
                : 'text-gray-400 hover:text-purple-300 hover:bg-purple-500/10'
            }`}
          >
            <Bookmark className="h-4 w-4" />
            Favorites ({favorites.length})
          </button>
        </div>
      </motion.div>

      <TrickGrid tricks={view === 'all' ? PREPOPULATED_TRICKS : favorites} />
    </div>
  );
}
