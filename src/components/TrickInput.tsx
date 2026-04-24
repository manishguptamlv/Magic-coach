import React, { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface TrickInputProps {
  onGenerate: (items: string) => Promise<void>;
  isLoading: boolean;
}

export function TrickInput({ onGenerate, isLoading }: TrickInputProps) {
  const [items, setItems] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.trim() && !isLoading) {
      onGenerate(items);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto"
    >
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex flex-col sm:flex-row items-center gap-4 bg-black/40 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-2xl">
          <input
            type="text"
            value={items}
            onChange={(e) => setItems(e.target.value)}
            placeholder="Enter everyday items (e.g. coin, pen, rubber band)"
            className="w-full bg-transparent text-white placeholder-gray-400 px-4 py-3 outline-none border-none focus:ring-0 text-lg"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!items.trim() || isLoading}
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white px-8 py-3 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)]"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Wand2 className="h-5 w-5" />
            )}
            <span>{isLoading ? 'Conjuring...' : 'Generate'}</span>
          </button>
        </div>
      </form>
    </motion.div>
  );
}
