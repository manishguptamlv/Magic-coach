import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import { MagicTrick } from '../types';
import { MagicCard } from './MagicCard';

interface TrickGridProps {
  tricks: MagicTrick[];
}

export function TrickGrid({ tricks }: TrickGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);

  const filteredTricks = useMemo(() => {
    return tricks.filter((trick) => {
      const matchesSearch = trick.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            trick.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDifficulty = selectedDifficulty ? trick.difficulty === selectedDifficulty : true;
      return matchesSearch && matchesDifficulty;
    });
  }, [tricks, searchQuery, selectedDifficulty]);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-6 items-center justify-between mb-12">
        <div className="relative w-full md:w-96 group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-purple-400 group-focus-within:text-pink-400 transition-colors" />
          </div>
          <input
            type="text"
            placeholder="Search magic tricks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-black/40 backdrop-blur-xl text-white placeholder-gray-500 pl-12 pr-4 py-3 rounded-2xl border border-white/10 focus:border-purple-500/50 outline-none transition-all shadow-[0_0_15px_rgba(138,43,226,0.1)] focus:shadow-[0_0_25px_rgba(138,43,226,0.3)]"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto hide-scrollbar">
          <Filter className="h-5 w-5 text-gray-400 mr-2 shrink-0" />
          {['All', 'Beginner', 'Intermediate', 'Advanced'].map((diff) => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff === 'All' ? null : diff)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                (diff === 'All' && !selectedDifficulty) || diff === selectedDifficulty
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredTricks.map((trick) => (
            <motion.div
              key={trick.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <MagicCard trick={trick} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredTricks.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-500 text-lg">No magical secrets found matching your search.</p>
        </div>
      )}
    </div>
  );
}
