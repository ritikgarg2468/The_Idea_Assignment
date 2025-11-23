import React from 'react';
import { motion } from 'framer-motion';
import { Investor } from '../types';
import { Trophy, TrendingUp, Crown } from 'lucide-react';

const investors: Investor[] = [
  { id: 1, name: "Aurelius Ventures", tier: "Sovereign", contribution: "$500M", equity: "12%" },
  { id: 2, name: "Gilded Horizons", tier: "Titan", contribution: "$125M", equity: "4.5%" },
  { id: 3, name: "Vanguard Capital", tier: "Vanguard", contribution: "$75M", equity: "2.1%" },
];

export const InvestorsRealm: React.FC = () => {
  return (
    <section className="relative min-h-screen py-32 px-6 flex flex-col items-center justify-center bg-gradient-to-b from-black via-gold-900/10 to-black">
      
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 px-4">
          <div>
            <h2 className="font-display text-5xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-gold-100 to-gold-600 mb-2">
              The High Table
            </h2>
            <p className="text-white/40 font-sans tracking-wide">Where capital fuels destiny.</p>
          </div>
          <div className="mt-8 md:mt-0 text-right">
             <div className="text-gold-500 font-display text-4xl">$700M+</div>
             <div className="text-xs uppercase tracking-widest text-white/30">Total Valuation</div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {investors.map((investor, i) => (
            <Card key={investor.id} investor={investor} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const Card: React.FC<{ investor: Investor; index: number }> = ({ investor, index }) => {
  const getIcon = () => {
    switch(investor.tier) {
      case 'Sovereign': return <Crown className="w-8 h-8 text-gold-400" />;
      case 'Titan': return <Trophy className="w-8 h-8 text-amber-300" />;
      default: return <TrendingUp className="w-8 h-8 text-yellow-200" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      whileHover={{ scale: 1.05, rotateX: 5, z: 50 }}
      className="group relative perspective-1000"
    >
      <div className="absolute inset-0 bg-gold-400/20 blur-[60px] opacity-0 group-hover:opacity-40 transition-opacity duration-700" />
      
      <div className="h-[400px] glass-panel rounded-xl p-8 flex flex-col justify-between border-t border-white/10 group-hover:border-gold-500/50 transition-colors">
        
        <div>
          <div className="flex justify-between items-start mb-8">
            <div className="p-3 bg-gradient-to-br from-gold-900/80 to-black rounded-lg border border-gold-500/20">
              {getIcon()}
            </div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/30">{investor.tier} Tier</span>
          </div>

          <h3 className="font-display text-2xl text-gold-100 mb-2">{investor.name}</h3>
          <div className="h-[1px] w-full bg-gradient-to-r from-gold-500/50 to-transparent my-6" />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <span className="text-white/40 text-sm">Contribution</span>
            <span className="font-display text-2xl text-gold-300">{investor.contribution}</span>
          </div>
          <div className="flex justify-between items-end">
             <span className="text-white/40 text-sm">Equity Held</span>
             <span className="font-mono text-gold-200">{investor.equity}</span>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-gold-600 via-gold-300 to-gold-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
      </div>
    </motion.div>
  );
};
