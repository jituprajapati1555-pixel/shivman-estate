'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { walkthroughSteps, heroCopy } from '@/data/walkthrough';
import { progressStore } from '@/lib/progress-store';
import { SCROLL_LENGTH_VH } from '@/data/scene-config';
import { GoldButton } from '@/components/ui/reveal';
import { Mouse } from 'lucide-react';

export default function WalkthroughOverlays() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const unsub = progressStore.subscribe(() => setProgress(progressStore.get()));
    return unsub;
  }, []);

  const active = walkthroughSteps.filter((s) => progress * 100 >= s.start && progress * 100 <= s.end);
  const current = active[active.length - 1];
  const skip = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis;
    const target = document.body.scrollHeight - window.innerHeight;
    if (lenis) lenis.scrollTo(target, { duration: 1.6 });
    else window.scrollTo({ top: target, behavior: 'smooth' });
  };

  return (
    <>
      {/* Glassmorphism caption card */}
      <div className="pointer-events-none fixed inset-x-0 bottom-24 z-30 flex justify-center px-5 sm:bottom-28">
        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card pointer-events-auto max-w-md rounded-2xl px-7 py-6 text-center"
            >
              <p className="eyebrow">
                {String(Math.round(progress * 100)).padStart(2, '0')} — Walkthrough
              </p>
              <h3 className="mt-2 font-display text-2xl text-foreground sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75">
                {current.description}
              </p>
              {current.cta && (
                <GoldButton href={current.cta.href} className="mt-5">
                  {current.cta.label}
                </GoldButton>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Vertical gold progress bar with section labels */}
      <div className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex">
        {walkthroughSteps.map((s) => {
          const reached = progress * 100 >= s.start;
          return (
            <div key={s.id} className="flex items-center gap-3">
              <span
                className={`text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${
                  reached ? 'text-gold-light' : 'text-foreground/30'
                }`}
              >
                {s.title}
              </span>
              <span
                className={`h-px transition-all duration-500 ${
                  reached ? 'w-8 bg-gold' : 'w-4 bg-foreground/25'
                }`}
              />
            </div>
          );
        })}
        <div className="mt-2 h-40 w-1 overflow-hidden rounded-full bg-gold/15">
          <div
            className="w-full rounded-full bg-gradient-to-b from-gold-light via-gold to-gold-deep"
            style={{ height: `${progress * 100}%` }}
          />
        </div>
      </div>

      {/* Scroll hint */}
      <AnimatePresence>
        {progress < 0.02 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none fixed inset-x-0 top-[38%] z-30 flex flex-col items-center gap-3"
          >
            <span className="flex h-12 w-8 items-start justify-center rounded-full border border-gold/50 p-1.5">
              <span className="h-2.5 w-1 animate-mouse-scroll rounded-full bg-gold" />
            </span>
            <span className="text-[11px] uppercase tracking-[0.35em] text-gold-light/90">
              {heroCopy.subtitle}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip intro */}
      <AnimatePresence>
        {progress > 0.01 && progress < 0.85 && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={skip}
            className="fixed bottom-6 left-6 z-30 rounded-full border border-gold/30 bg-[#0a0a0b]/60 px-5 py-2 text-[11px] uppercase tracking-[0.25em] text-gold-light/90 backdrop-blur-md transition-colors hover:bg-gold/15"
          >
            Skip Intro
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
