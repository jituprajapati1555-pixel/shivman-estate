'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal, GoldButton } from '@/components/ui/reveal';
import { testimonials } from '@/data/site';

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timer.current = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 6500);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    if (timer.current) clearInterval(timer.current);
    setIdx((i) => (i + dir + testimonials.length) % testimonials.length);
    timer.current = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 6500);
  };

  const t = testimonials[idx];
  return (
    <section className="section-emerald noise-texture py-24 lg:py-32">
      <div className="container-lux max-w-4xl">
        <Reveal className="text-center">
          <p className="eyebrow">Voices</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            What Our <span className="text-gold-gradient">Families Say</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="mt-12">
          <div className="glass-card relative rounded-3xl px-8 py-12 text-center sm:px-14">
            <Quote className="mx-auto h-10 w-10 text-gold/60" />
            <AnimatePresence mode="wait">
              <motion.figure
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.5 }}
              >
                <blockquote className="mt-6 font-display text-xl leading-relaxed text-foreground/90 sm:text-2xl">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-7">
                  <p className="font-semibold tracking-wide text-gold-light">{t.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">{t.role}</p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <div className="mt-9 flex items-center justify-center gap-6">
              <button
                onClick={() => go(-1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold/15"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIdx(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === idx ? 'w-8 bg-gold' : 'w-1.5 bg-gold/30'
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() => go(1)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold/15"
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCTA() {
  const particles = Array.from({ length: 26 }, (_, i) => ({
    left: `${(i * 37) % 100}%`,
    top: `${(i * 53) % 100}%`,
    delay: (i % 8) * 0.7,
    size: 2 + (i % 3),
  }));
  return (
    <section id="enquire" className="relative overflow-hidden py-28 lg:py-36">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 110%, rgba(212,175,55,0.22), transparent 65%), linear-gradient(180deg, #0a0a0b, #111114 55%, #0a0a0b)',
        }}
      />
      {particles.map((p, i) => (
        <span
          key={i}
          className="absolute animate-float-slow rounded-full bg-gold-light/70"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            boxShadow: '0 0 8px rgba(246,227,161,0.8)',
          }}
        />
      ))}
      <Reveal className="container-lux relative text-center">
        <p className="eyebrow">Private Preview</p>
        <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl sm:text-5xl lg:text-6xl">
          Book a <span className="text-gold-gradient">Private Site Visit</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-muted">
          Walk the tower with our senior advisors. Champagne on the sky terrace,
          on us.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
          <GoldButton href="/contact">Enquire Now</GoldButton>
          <GoldButton variant="outline" href="/about">
            Our Story
          </GoldButton>
        </div>
      </Reveal>
    </section>
  );
}
