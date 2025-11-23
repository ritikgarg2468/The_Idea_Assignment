import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const words = ["Architecting", "The", "Golden", "Future"];

  return (
    <section ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      
      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6 flex items-center justify-center gap-3"
        >
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-gold-500" />
          <span className="text-gold-400 font-sans tracking-[0.4em] text-xs uppercase">Est. 2024</span>
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-gold-500" />
        </motion.div>

        <h1 className="flex flex-col items-center">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ y: 100, opacity: 0, rotateX: -20 }}
              animate={{ y: 0, opacity: 1, rotateX: 0 }}
              transition={{ 
                duration: 1, 
                delay: 0.4 + (i * 0.15),
                type: "spring",
                damping: 12
              }}
              className="font-display font-bold text-5xl md:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-gold-100 via-gold-300 to-gold-600 leading-[0.9] tracking-tighter mix-blend-color-dodge"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-8 text-white/60 font-sans font-light max-w-lg mx-auto text-sm md:text-base leading-relaxed"
        >
          Where intellect meets capital. A sanctuary for the boldest minds and the deepest pockets.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] text-gold-500 uppercase tracking-widest">Explore</span>
          <ArrowDown className="w-5 h-5 text-gold-400 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};
