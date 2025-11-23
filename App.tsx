import React from 'react';
import { OrbBackground } from './components/OrbBackground';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ThinkersClub } from './components/ThinkersClub';
import { LegacyTimeline } from './components/LegacyTimeline';
import { TheVault } from './components/TheVault';
import { InvestorsRealm } from './components/InvestorsRealm';
import { MembershipTiers } from './components/MembershipTiers';
import { SectionId } from './types';

function App() {
  const scrollToSection = (section: SectionId) => {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-obsidian text-gold-100 min-h-screen selection:bg-gold-500 selection:text-black font-sans">
      <OrbBackground />
      
      <Navigation onNavigate={scrollToSection} />

      <main className="relative z-10 flex flex-col gap-0">
        <div id={SectionId.HERO}>
          <Hero />
        </div>
        
        <div id={SectionId.THINKERS}>
          <ThinkersClub />
        </div>

        <div id={SectionId.LEGACY}>
          <LegacyTimeline />
        </div>

        <div id={SectionId.VAULT}>
          <TheVault />
        </div>

        <div id={SectionId.INVESTORS}>
          <InvestorsRealm />
        </div>

        <div id={SectionId.MEMBERSHIP}>
          <MembershipTiers />
        </div>

        <footer id={SectionId.CONTACT} className="py-20 border-t border-white/5 bg-black/80 backdrop-blur-lg">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <h4 className="font-display text-3xl text-gold-400 mb-4">The Golden Architects</h4>
              <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                We do not just predict the future; we pour the foundation for it. Join the collective where intellect meets unlimited capital.
              </p>
            </div>
            
            <div>
              <h5 className="font-bold text-white mb-4 uppercase tracking-widest text-xs">Platform</h5>
              <ul className="space-y-2 text-sm text-white/50">
                <li><a href="#" className="hover:text-gold-400 transition-colors">The Vault</a></li>
                <li><a href="#" className="hover:text-gold-400 transition-colors">Thinkers Club</a></li>
                <li><a href="#" className="hover:text-gold-400 transition-colors">Membership</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-white mb-4 uppercase tracking-widest text-xs">Legal</h5>
              <ul className="space-y-2 text-sm text-white/50">
                <li><a href="#" className="hover:text-gold-400 transition-colors">Privacy Protocol</a></li>
                <li><a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-gold-400 transition-colors">Disclosures</a></li>
              </ul>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex justify-between items-center text-xs text-white/20 uppercase tracking-widest">
            <span>© 2024 The Idea Company</span>
            <span>Est. MMXIV</span>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;