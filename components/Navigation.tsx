import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionId } from '../types';
import { Diamond, Menu, X, ArrowRight } from 'lucide-react';

interface NavigationProps {
  onNavigate: (section: SectionId) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.HERO);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Determine active section for highlighting
      const sections = Object.values(SectionId);
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200 && rect.bottom >= 200) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: SectionId.THINKERS, label: "The Thinkers" },
    { id: SectionId.LEGACY, label: "Legacy" },
    { id: SectionId.VAULT, label: "The Vault" },
    { id: SectionId.INVESTORS, label: "Investors" },
    { id: SectionId.MEMBERSHIP, label: "Membership" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'py-4 bg-black/80 backdrop-blur-xl border-b border-gold-500/10 shadow-[0_0_50px_-12px_rgba(212,165,42,0.1)]' 
            : 'py-8 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onNavigate(SectionId.HERO)}
          >
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 border border-gold-500/30 rotate-45 group-hover:rotate-90 transition-transform duration-700 ease-in-out" />
              <div className="absolute inset-2 border border-gold-400/50 rotate-45 group-hover:-rotate-90 transition-transform duration-700 ease-in-out delay-75" />
              <Diamond className="w-4 h-4 text-gold-400 fill-gold-400" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-[0.2em] text-gold-100 uppercase leading-none">
                The Idea
              </span>
              <span className="text-[10px] text-gold-500/60 uppercase tracking-widest leading-none mt-1">
                Architects
              </span>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-1 bg-white/5 backdrop-blur-sm rounded-full border border-white/5 p-1 pr-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative px-5 py-2 text-xs font-medium uppercase tracking-widest transition-colors duration-300 rounded-full overflow-hidden ${
                    activeSection === item.id ? 'text-black' : 'text-gold-100/60 hover:text-gold-100'
                  }`}
                >
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="navHighlight"
                      className="absolute inset-0 bg-gold-500"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              ))}
            </div>
            
            <button 
              onClick={() => onNavigate(SectionId.CONTACT)}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold-400 hover:text-white transition-colors group"
            >
              <span>Login</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden">
            <button 
              onClick={() => setMobileOpen(true)} 
              className="text-gold-200 p-2 hover:bg-white/5 rounded-full transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0%)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col"
          >
            <div className="flex justify-end p-8">
              <button 
                onClick={() => setMobileOpen(false)}
                className="text-white/50 hover:text-gold-400 transition-colors"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center gap-8">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileOpen(false);
                  }}
                  className="group relative"
                >
                  <span className="font-display text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-gold-200 to-gold-600 group-hover:text-white transition-colors duration-500">
                    {item.label}
                  </span>
                  <div className="h-[1px] w-0 bg-gold-500 absolute bottom-0 left-0 group-hover:w-full transition-all duration-500" />
                </motion.button>
              ))}
            </div>

            <div className="p-8 text-center border-t border-white/10">
              <p className="text-gold-500/40 text-xs uppercase tracking-[0.3em]">The Golden Architects</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};