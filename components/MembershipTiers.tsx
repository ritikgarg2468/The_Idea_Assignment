import React from 'react';
import { motion } from 'framer-motion';
import { Check, Star, Hexagon } from 'lucide-react';

const tiers = [
  {
    name: "Initiate",
    price: "ETH 2.5",
    features: ["Access to Thinkers Club", "Weekly Strategy Digest", "Community Forum Access", "Basic Network Events"],
    color: "from-slate-700 to-slate-900",
    accent: "text-slate-300",
    border: "border-white/10"
  },
  {
    name: "Architect",
    price: "ETH 10.0",
    features: ["Full Vault Access", "Direct Gemini AI Consults", "Investor Matching", "Private Retreat Invites", "Voting Rights"],
    color: "from-gold-600 via-gold-500 to-gold-700",
    accent: "text-black",
    featured: true,
    border: "border-gold-400"
  },
  {
    name: "Sovereign",
    price: "Invite Only",
    features: ["Equity Pool Participation", "Board Advisory Seat", "Global Concierge", "Anonymous Banking", "Legacy Planning"],
    color: "from-obsidian to-black",
    accent: "text-gold-200",
    border: "border-gold-500/30"
  }
];

export const MembershipTiers: React.FC = () => {
  return (
    <section className="relative min-h-screen py-32 px-6 flex flex-col items-center justify-center">
      <div className="max-w-7xl mx-auto w-full">
        <div className="text-center mb-20">
           <h2 className="font-display text-5xl text-gold-100 mb-6">Membership</h2>
           <p className="text-white/50 max-w-2xl mx-auto">Select your level of influence. Join the architects of the new world.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className={`relative rounded-2xl p-8 ${tier.featured ? 'bg-gradient-to-b from-gold-900/80 to-black scale-110 z-10 shadow-[0_0_50px_rgba(212,165,42,0.2)] border border-gold-500' : 'bg-black/40 border border-white/10 backdrop-blur-sm hover:border-gold-500/30 transition-colors'}`}
            >
               {tier.featured && (
                 <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold-500 text-black px-4 py-1 text-xs font-bold uppercase tracking-widest rounded-full">
                   Most Coveted
                 </div>
               )}

               <div className="mb-8 text-center">
                 <h3 className={`font-display text-2xl mb-2 ${tier.featured ? 'text-gold-100' : 'text-white'}`}>{tier.name}</h3>
                 <div className={`font-mono text-3xl font-bold ${tier.featured ? 'text-gold-400' : 'text-white/60'}`}>{tier.price}</div>
                 <div className="text-xs text-white/30 uppercase tracking-widest mt-1">/ Year</div>
               </div>

               <ul className="space-y-4 mb-8">
                 {tier.features.map((feat, idx) => (
                   <li key={idx} className="flex items-center gap-3 text-sm">
                     <div className={`p-1 rounded-full ${tier.featured ? 'bg-gold-500 text-black' : 'bg-white/10 text-white'}`}>
                       <Check className="w-3 h-3" />
                     </div>
                     <span className="text-white/70">{feat}</span>
                   </li>
                 ))}
               </ul>

               <button className={`w-full py-4 uppercase tracking-widest text-xs font-bold rounded-lg transition-all ${
                 tier.featured 
                 ? 'bg-gold-500 text-black hover:bg-gold-400 hover:scale-105 shadow-lg shadow-gold-900/50' 
                 : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
               }`}>
                 {tier.price === "Invite Only" ? "Request Audit" : "Begin Initiation"}
               </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};