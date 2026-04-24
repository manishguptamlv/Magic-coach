import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Share2, Copy, CheckCircle2, Coins, Activity, Layers, Brain, EyeOff, Sparkles } from 'lucide-react';
import { MagicTrick } from '../types';
import { useSound } from '../hooks/useSound';
import { cn } from '../lib/utils';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface MagicCardProps {
  trick: MagicTrick;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Coins,
  Activity,
  Layers,
  Brain,
  EyeOff,
  Sparkles,
};

export function MagicCard({ trick }: MagicCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copied, setCopied] = useState(false);
  const { playFlipSound } = useSound();
  const [favorites, setFavorites] = useLocalStorage<MagicTrick[]>('favorites', []);

  const isFavorite = favorites.some((f) => f.id === trick.id);

  const toggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFavorite) {
      setFavorites(favorites.filter((f) => f.id !== trick.id));
    } else {
      setFavorites([...favorites, trick]);
    }
  };

  const handleFlip = () => {
    playFlipSound();
    setIsFlipped(!isFlipped);
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `
✨ ${trick.title} ✨
Difficulty: ${trick.difficulty}
Items: ${trick.requiredItems.join(', ')}

Setup:
${trick.setup}

Performance:
${trick.performanceSteps.map((step, i) => `${i + 1}. ${step}`).join('\n')}

Secret:
${trick.secretMethod}

Tips:
${trick.presentationTips}
    `.trim();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (navigator.share) {
      try {
        await navigator.share({
          title: trick.title,
          text: `Check out this magic trick: ${trick.title}!`,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };

  const Icon = trick.iconName && ICON_MAP[trick.iconName] ? ICON_MAP[trick.iconName] : Sparkles;

  const difficultyColors = {
    Beginner: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
    Intermediate: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
    Advanced: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
  };

  return (
    <div className="relative w-full max-w-md mx-auto h-[600px] perspective-1000">
      <motion.div
        className="w-full h-full relative preserve-3d cursor-pointer"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        whileHover="hover"
        variants={{
          hover: { scale: 1.02 }
        }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 260, damping: 20 }}
        onClick={handleFlip}
      >
        {/* Front of Card */}
        <motion.div 
          className="absolute w-full h-full backface-hidden rounded-3xl"
          variants={{
            hover: {
              boxShadow: [
                "0px 0px 20px rgba(138,43,226,0.2)",
                "0px 0px 60px rgba(168,85,247,0.6)",
                "0px 0px 20px rgba(138,43,226,0.2)"
              ],
              transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }
          }}
          initial={{ boxShadow: "0px 0px 20px rgba(138,43,226,0.2)" }}
        >
          <div className="w-full h-full bg-gradient-to-br from-indigo-950/80 via-purple-900/80 to-black/90 backdrop-blur-xl rounded-3xl border border-white/10 p-8 flex flex-col items-center justify-center text-center group">
            <div className="absolute top-6 right-6 flex gap-3">
              <button
                onClick={toggleFavorite}
                className="p-2 rounded-full bg-black/40 hover:bg-white/10 transition-colors z-10"
              >
                <Bookmark
                  className={cn('h-5 w-5 transition-colors', isFavorite ? 'fill-purple-400 text-purple-400' : 'text-gray-400')}
                />
              </button>
            </div>

            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 transition-transform duration-500">
              <Icon className="h-12 w-12 text-purple-300" />
            </div>

            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">{trick.title}</h2>
            <p className="text-gray-400 mb-8 line-clamp-3">{trick.description}</p>

            <div className={cn('px-4 py-1.5 rounded-full border text-sm font-medium', difficultyColors[trick.difficulty])}>
              {trick.difficulty}
            </div>

            <div className="absolute bottom-8 text-gray-500 text-sm flex items-center gap-2 animate-pulse">
              <Sparkles className="h-4 w-4" />
              Click to reveal magic
            </div>
          </div>
        </motion.div>

        {/* Back of Card */}
        <motion.div 
          className="absolute w-full h-full backface-hidden rotate-y-180 rounded-3xl"
          variants={{
            hover: {
              boxShadow: [
                "0px 0px 30px rgba(168,85,247,0.3)",
                "0px 0px 70px rgba(236,72,153,0.6)",
                "0px 0px 30px rgba(168,85,247,0.3)"
              ],
              transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }
          }}
          initial={{ boxShadow: "0px 0px 30px rgba(168,85,247,0.3)" }}
        >
          <div className="w-full h-full bg-gradient-to-br from-gray-900 via-indigo-950 to-black rounded-3xl border border-purple-500/30 p-6 flex flex-col overflow-hidden">
            <div className="flex justify-between items-start mb-6 shrink-0">
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                {trick.title}
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-gray-300"
                  title="Copy Instructions"
                >
                  {copied ? <CheckCircle2 className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
                </button>
                <button
                  onClick={handleShare}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-gray-300"
                  title="Share Trick"
                >
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-6 text-sm text-gray-300">
              <section>
                <h4 className="text-purple-300 font-semibold mb-2 flex items-center gap-2">
                  <Layers className="h-4 w-4" /> Required Items
                </h4>
                <ul className="list-disc list-inside space-y-1 text-gray-400">
                  {trick.requiredItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="text-purple-300 font-semibold mb-2">Setup</h4>
                <p className="text-gray-400 leading-relaxed">{trick.setup}</p>
              </section>

              <section>
                <h4 className="text-purple-300 font-semibold mb-2">Performance Steps</h4>
                <ol className="list-decimal list-inside space-y-2 text-gray-400">
                  {trick.performanceSteps.map((step, i) => (
                    <li key={i} className="leading-relaxed">{step}</li>
                  ))}
                </ol>
              </section>

              <section className="bg-purple-950/30 p-4 rounded-xl border border-purple-500/20">
                <h4 className="text-pink-300 font-semibold mb-2 flex items-center gap-2">
                  <EyeOff className="h-4 w-4" /> The Secret
                </h4>
                <p className="text-gray-300 leading-relaxed">{trick.secretMethod}</p>
              </section>

              <section>
                <h4 className="text-purple-300 font-semibold mb-2">Presentation Tips</h4>
                <p className="text-gray-400 leading-relaxed italic">"{trick.presentationTips}"</p>
              </section>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
