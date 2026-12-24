'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { galleryTiles, type GalleryTile } from '@/data/site';

function TileArt({ art }: { art: GalleryTile['art'] }) {
  const stroke = 'rgba(246, 227, 161, 0.5)';
  switch (art) {
    case 'facade':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={40 + i * 24} y1="20" x2={40 + i * 24} y2="180" stroke={stroke} />
          ))}
          {[40, 70, 100, 130, 160].map((y) => (
            <line key={y} x1="30" y1={y} x2="170" y2={y} stroke={stroke} strokeWidth="0.5" />
          ))}
        </svg>
      );
    case 'lobby':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
          <circle cx="100" cy="60" r="26" stroke={stroke} />
          <circle cx="100" cy="60" r="14" stroke={stroke} strokeWidth="0.6" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <line key={a} x1="100" y1="60" x2={100 + Math.cos((a * Math.PI) / 180) * 40} y2={60 + Math.sin((a * Math.PI) / 180) * 40} stroke={stroke} strokeWidth="0.6" />
          ))}
          <line x1="30" y1="150" x2="170" y2="150" stroke={stroke} />
          <line x1="30" y1="164" x2="170" y2="164" stroke={stroke} strokeWidth="0.5" />
        </svg>
      );
    case 'pool':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M20 ${90 + i * 22} q 30 -12 60 0 t 60 0 t 40 0`} stroke={stroke} strokeWidth="1.2" />
          ))}
          <line x1="10" y1="176" x2="190" y2="176" stroke={stroke} strokeWidth="0.6" />
        </svg>
      );
    case 'skyline':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
          <circle cx="140" cy="50" r="18" stroke={stroke} />
          {[[30, 110, 60], [60, 90, 80], [95, 120, 55], [130, 100, 75], [160, 130, 45]].map(([x, y, w], i) => (
            <rect key={i} x={x} y={y} width={w} height={200 - y} stroke={stroke} />
          ))}
        </svg>
      );
    case 'interior':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
          <rect x="30" y="110" width="90" height="30" rx="8" stroke={stroke} />
          <rect x="30" y="96" width="90" height="10" rx="4" stroke={stroke} strokeWidth="0.7" />
          <circle cx="150" cy="120" r="16" stroke={stroke} />
          <line x1="150" y1="104" x2="150" y2="80" stroke={stroke} strokeWidth="0.8" />
          <rect x="20" y="160" width="160" height="4" stroke={stroke} strokeWidth="0.5" />
          <line x1="170" y1="30" x2="170" y2="160" stroke={stroke} strokeWidth="1.4" opacity="0.6" />
        </svg>
      );
    case 'terrace':
      return (
        <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
          {[16, 18, 20, 22, 24, 26, 28, 30].map((r, i) => (
            <circle key={i} cx={40 + i * 18} cy={60 + ((i * 29) % 60)} r="1.6" fill={stroke} />
          ))}
          <path d="M20 140 h160" stroke={stroke} />
          <path d="M40 140 v40 M80 140 v40 M120 140 v40 M160 140 v40" stroke={stroke} strokeWidth="0.6" />
          <circle cx="100" cy="110" r="12" stroke={stroke} />
          <path d="M92 118 q8 -14 16 0" stroke={stroke} strokeWidth="0.8" />
        </svg>
      );
  }
}

export default function Gallery() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const open = openIdx !== null ? galleryTiles[openIdx] : null;

  return (
    <section className="section-navy noise-texture py-24 lg:py-32">
      <div className="container-lux">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Moments</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            The <span className="text-gold-gradient">Gallery</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6 lg:grid-rows-2">
          {galleryTiles.map((t, i) => (
            <Reveal
              key={t.id}
              delay={(i % 3) * 0.08}
              className={i === 0 ? 'col-span-2 row-span-2' : ''}
            >
              <button
                onClick={() => setOpenIdx(i)}
                className="group relative h-48 w-full overflow-hidden rounded-2xl border border-gold/15 transition-all duration-500 hover:shadow-gold-glow lg:h-full"
                style={{ background: t.gradient }}
                aria-label={`Open ${t.title}`}
              >
                <div className="absolute inset-0 p-6 transition-transform duration-700 group-hover:scale-110">
                  <TileArt art={t.art} />
                </div>
                <span className="absolute bottom-3 left-4 text-left text-[11px] uppercase tracking-[0.2em] text-gold-light/90">
                  {t.title}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-6 backdrop-blur-md"
            onClick={() => setOpenIdx(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="relative w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/25"
                style={{ background: open.gradient }}
              >
                <div className="absolute inset-0 p-12">
                  <TileArt art={open.art} />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <p className="font-display text-xl text-gold-light">{open.title}</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setOpenIdx((openIdx! - 1 + galleryTiles.length) % galleryTiles.length)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold hover:bg-gold/15"
                    aria-label="Previous"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    onClick={() => setOpenIdx((openIdx! + 1) % galleryTiles.length)}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold hover:bg-gold/15"
                    aria-label="Next"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
              <button
                onClick={() => setOpenIdx(null)}
                className="absolute -top-4 right-0 flex h-10 w-10 -translate-y-full items-center justify-center rounded-full border border-gold/30 text-gold hover:bg-gold/15"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
