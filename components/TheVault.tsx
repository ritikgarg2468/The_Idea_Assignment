import React from 'react';
import { motion } from 'framer-motion';
import { Lock, FileKey, ShieldCheck, Database } from 'lucide-react';

const artifacts = [
  { id: 1, title: "Project: Helios", type: "Energy Grid", status: "Locked" },
  { id: 2, title: "Project: Chimera", type: "Bio-Synthetic", status: "Locked" },
  { id: 3, title: "Project: Aeon", type: "Time Exchange", status: "Locked" },
  { id: 4, title: "Project: Void", type: "Space Logistics", status: "Locked" },
  { id: 5, title: "Project: Nexus", type: "Neural Link", status: "Locked" },
  { id: 6, title: "Project: Core", type: "Deep Earth", status: "Locked" },
];

export const TheVault: React.FC = () => {
  return (
    <section className="relative min-h-screen py-32 px-6 flex flex-col items-center">
      {/* Background Mesh */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(5,5,5,0.9),rgba(5,5,5,0.9)),url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/5 pb-8">
          <div>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-2">The Vault</h2>
            <p className="text-gold-500/60 font-mono text-sm uppercase tracking-widest">Restricted Access // Class A Clearance</p>
          </div>
          <div className="mt-6 md:mt-0 flex gap-4 text-xs font-mono text-white/30">
            <span className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-gold-600" /> Secure Connection</span>
            <span className="flex items-center gap-2"><Database className="w-4 h-4 text-gold-600" /> Encrypted</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artifacts.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative h-64 perspective-1000"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 rounded-lg border border-white/10 backdrop-blur-md transition-all duration-300 group-hover:border-gold-500/30">
                {/* Scanline effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold-500/5 to-transparent h-[200%] w-full animate-[scan_3s_linear_infinite] opacity-0 group-hover:opacity-100 pointer-events-none" />
                
                <div className="h-full flex flex-col items-center justify-center p-6 text-center">
                  <div className="mb-6 p-4 rounded-full bg-black/50 border border-gold-500/20 group-hover:border-gold-500 group-hover:shadow-[0_0_20px_rgba(212,165,42,0.4)] transition-all duration-500">
                    <Lock className="w-6 h-6 text-gold-500/50 group-hover:text-gold-100 transition-colors" />
                  </div>
                  
                  <h3 className="font-display text-xl text-gold-200 mb-2">{item.title}</h3>
                  <p className="text-white/40 text-sm font-sans mb-4">{item.type}</p>
                  
                  <div className="px-3 py-1 bg-red-900/20 border border-red-500/20 rounded text-[10px] uppercase tracking-widest text-red-400 group-hover:bg-gold-900/20 group-hover:border-gold-500/20 group-hover:text-gold-400 transition-colors">
                    {item.status}
                  </div>
                </div>
                
                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-gold-500/30 group-hover:w-4 group-hover:h-4 transition-all" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-gold-500/30 group-hover:w-4 group-hover:h-4 transition-all" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-gold-500/30 group-hover:w-4 group-hover:h-4 transition-all" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-gold-500/30 group-hover:w-4 group-hover:h-4 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};