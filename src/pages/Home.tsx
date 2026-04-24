import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrickInput } from '../components/TrickInput';
import { MagicCard } from '../components/MagicCard';
import { generateMagicTrick } from '../lib/gemini';
import { MagicTrick } from '../types';
import { Sparkles } from 'lucide-react';

export function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [trick, setTrick] = useState<MagicTrick | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (items: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const newTrick = await generateMagicTrick(items);
      setTrick(newTrick);
    } catch (err) {
      setError('The magic faded... Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-[128px] -z-10" />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center justify-center p-3 bg-white/5 rounded-2xl border border-white/10 mb-6 shadow-[0_0_30px_rgba(168,85,247,0.2)]">
          <Sparkles className="h-8 w-8 text-purple-400" />
        </div>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          AI Magic <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">Generator</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
          Enter everyday items you have around you, and our AI will conjure a unique magic trick you can perform instantly.
        </p>
      </motion.div>

      <TrickInput onGenerate={handleGenerate} isLoading={isLoading} />

      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-red-400 bg-red-400/10 px-6 py-3 rounded-xl border border-red-400/20"
        >
          {error}
        </motion.div>
      )}

      <div className="mt-16 w-full max-w-md mx-auto">
        <AnimatePresence mode="wait">
          {isLoading && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-purple-500 blur-xl opacity-50 animate-pulse rounded-full" />
                <Sparkles className="h-12 w-12 text-purple-300 animate-spin-slow relative z-10" />
              </div>
              <p className="mt-6 text-purple-300 animate-pulse font-medium tracking-widest uppercase text-sm">
                Consulting the ancient scrolls...
              </p>
            </motion.div>
          )}

          {!isLoading && trick && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 40, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', bounce: 0.4, duration: 0.8 }}
            >
              <MagicCard trick={trick} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
