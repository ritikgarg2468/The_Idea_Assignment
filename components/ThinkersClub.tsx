import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Loader2, Feather } from 'lucide-react';
import { refineIdea } from '../services/geminiService';
import { IdeaResult } from '../types';

export const ThinkersClub: React.FC = () => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<IdeaResult | null>(null);

  const handleArchitect = async () => {
    if (!input.trim()) return;
    setIsLoading(true);
    setResult(null);
    const data = await refineIdea(input);
    setResult(data);
    setIsLoading(false);
  };

  return (
    <section className="relative min-h-screen py-32 px-6 flex flex-col items-center">
      <div className="max-w-4xl w-full mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-6xl text-gold-200 mb-4"
          >
            The Thinkers Club
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/50 font-sans max-w-md mx-auto"
          >
            Offer us a spark. The Golden Architect will return a flame.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* Input Area */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-8 rounded-2xl relative group"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent opacity-50" />
            
            <label className="block text-gold-400 text-xs tracking-widest uppercase mb-4 font-bold">
              Concept Genesis
            </label>
            
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g. A marketplace for trading time..."
              className="w-full h-40 bg-black/50 border border-white/10 rounded-lg p-4 text-gold-100 font-serif text-lg focus:outline-none focus:border-gold-500/50 transition-colors resize-none placeholder-white/20"
            />
            
            <div className="mt-6 flex justify-end">
              <button
                onClick={handleArchitect}
                disabled={isLoading || !input}
                className="flex items-center gap-3 px-8 py-3 bg-gold-600 hover:bg-gold-500 text-black font-bold uppercase tracking-widest text-xs transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
              >
                {isLoading ? <Loader2 className="animate-spin w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                <span>Transmute</span>
              </button>
            </div>
          </motion.div>

          {/* Output Area */}
          <div className="relative min-h-[300px]">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, rotateY: 90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-gradient-to-br from-gold-900/40 to-black border border-gold-500/30 p-8 rounded-2xl relative overflow-hidden"
                >
                  <div className="absolute top-[-50%] right-[-50%] w-full h-full bg-gold-500/10 blur-[80px]" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4 text-gold-400">
                      <Feather className="w-5 h-5" />
                      <span className="text-xs tracking-widest uppercase">Blueprint</span>
                    </div>

                    <h3 className="font-display text-3xl text-gold-100 mb-2">{result.title}</h3>
                    <p className="font-serif italic text-gold-300/80 mb-8 border-l-2 border-gold-500/50 pl-4">
                      "{result.tagline}"
                    </p>

                    <div className="space-y-4">
                      {result.strategy.map((strat, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="font-display text-gold-600 text-xl font-bold">0{i + 1}</span>
                          <p className="text-white/70 text-sm leading-relaxed">{strat}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex flex-col items-center justify-center border border-dashed border-white/10 rounded-2xl p-8"
                >
                  <div className="w-16 h-16 rounded-full bg-gold-500/5 flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6 text-gold-500/50" />
                  </div>
                  <p className="text-white/20 text-sm uppercase tracking-widest">Awaiting Input</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
