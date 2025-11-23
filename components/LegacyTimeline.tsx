import React from 'react';
import { motion } from 'framer-motion';

const milestones = [
  { year: '2021', title: 'The Inception', description: 'A coalition of minds formed in the digital ether.' },
  { year: '2022', title: 'First Gold', description: 'The first billion-dollar valuation architected from a napkin sketch.' },
  { year: '2023', title: 'Global Reach', description: 'Expanding influence across 4 continents and 12 industries.' },
  { year: '2024', title: 'The New Era', description: 'Integrating AI to transmute raw thought into sovereign capital.' },
];

export const LegacyTimeline: React.FC = () => {
  return (
    <section className="relative min-h-screen py-32 px-6 bg-obsidian overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold-500 font-mono text-xs uppercase tracking-widest"
          >
            History & Future
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="font-display text-5xl md:text-7xl text-gold-100 mt-4"
          >
            Our Legacy
          </motion.h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-500/50 to-transparent transform md:-translate-x-1/2" />

          <div className="space-y-24">
            {milestones.map((item, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`flex flex-col md:flex-row gap-8 md:gap-0 relative ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content Side */}
                <div className="md:w-1/2 pl-16 md:pl-0 md:px-12 flex flex-col justify-center md:text-right">
                  <div className={index % 2 === 0 ? 'md:text-left' : 'md:text-right'}>
                    <span className="font-display text-6xl md:text-8xl text-transparent bg-clip-text bg-gradient-to-b from-gold-500/20 to-transparent absolute -top-10 opacity-30 select-none">
                      {item.year}
                    </span>
                    <h3 className="font-display text-2xl text-gold-200 relative z-10">{item.title}</h3>
                    <p className="font-sans text-white/50 mt-4 leading-relaxed relative z-10">{item.description}</p>
                  </div>
                </div>

                {/* Center Node */}
                <div className="absolute left-[14px] md:left-1/2 top-0 w-3 h-3 md:-translate-x-1/2 rounded-full bg-gold-500 shadow-[0_0_15px_rgba(212,165,42,0.8)] z-20 mt-2">
                  <div className="absolute inset-0 animate-ping bg-gold-400 rounded-full opacity-50" />
                </div>

                {/* Empty Side for Spacing */}
                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};