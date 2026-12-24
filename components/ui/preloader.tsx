'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2 } from 'lucide-react';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let value = 0;
    const id = setInterval(() => {
      value = Math.min(100, value + Math.random() * 16 + 6);
      setProgress(Math.floor(value));
      if (value >= 100) {
        clearInterval(id);
        setTimeout(() => setDone(true), 450);
      }
    }, 120);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#0a0a0b]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-gold/10 shadow-gold-glow">
              <Building2 className="text-gold" size={28} />
            </span>
            <span className="mt-6 font-display text-2xl tracking-[0.3em]">
              SHIVAM <span className="text-gold-gradient">ESTATE</span>
            </span>
            <span className="mt-2 text-[10px] uppercase tracking-[0.5em] text-muted">
              Where Luxury Meets Legacy
            </span>
          </motion.div>
          <div className="mt-10 w-56">
            <div className="h-px w-full bg-gold/20">
              <div
                className="h-px bg-gradient-to-r from-gold-light via-gold to-gold-deep transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 text-center text-xs tracking-[0.3em] text-gold/80">
              {progress}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
