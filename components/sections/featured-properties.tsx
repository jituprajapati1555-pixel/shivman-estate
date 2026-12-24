'use client';

import { Reveal, GoldButton } from '@/components/ui/reveal';
import { featuredProperties, type Property } from '@/data/site';
import { BedDouble, Ruler, MapPin, ArrowRight } from 'lucide-react';

function LineArt({ kind }: { kind: Property['lineArt'] }) {
  const stroke = 'rgba(246, 227, 161, 0.55)';
  if (kind === 'tower')
    return (
      <svg viewBox="0 0 200 140" className="h-full w-full" fill="none">
        <rect x="80" y="14" width="40" height="112" stroke={stroke} />
        {[28, 44, 60, 76, 92, 108].map((y) => (
          <g key={y}>
            <line x1="86" y1={y} x2="114" y2={y} stroke={stroke} strokeWidth="0.6" />
            <line x1="100" y1={y - 8} x2="100" y2={y - 2} stroke={stroke} strokeWidth="0.6" />
          </g>
        ))}
        <line x1="100" y1="14" x2="100" y2="4" stroke={stroke} strokeWidth="0.8" />
        <circle cx="100" cy="4" r="2" fill={stroke} />
      </svg>
    );
  if (kind === 'villa')
    return (
      <svg viewBox="0 0 200 140" className="h-full w-full" fill="none">
        <rect x="40" y="60" width="120" height="66" stroke={stroke} />
        <path d="M34 60 L100 26 L166 60" stroke={stroke} />
        <rect x="88" y="86" width="24" height="40" stroke={stroke} />
        {[50, 70, 90, 110, 130].map((x) => (
          <line key={x} x1={x} y1="70" x2={x} y2="80" stroke={stroke} strokeWidth="0.7" />
        ))}
        <rect x="120" y="70" width="26" height="18" stroke={stroke} strokeWidth="0.7" />
        <rect x="54" y="70" width="26" height="18" stroke={stroke} strokeWidth="0.7" />
      </svg>
    );
  return (
    <svg viewBox="0 0 200 140" className="h-full w-full" fill="none">
      <rect x="60" y="40" width="80" height="86" stroke={stroke} />
      <rect x="76" y="24" width="48" height="16" stroke={stroke} />
      {[54, 70, 86, 102].map((y) => (
        <line key={y} x1="66" y1={y} x2="134" y2={y} stroke={stroke} strokeWidth="0.6" />
      ))}
      <rect x="88" y="106" width="24" height="20" stroke={stroke} strokeWidth="0.7" />
      <line x1="70" y1="50" x2="70" y2="62" stroke={stroke} strokeWidth="1.4" opacity="0.7" />
      <line x1="130" y1="50" x2="130" y2="62" stroke={stroke} strokeWidth="1.4" opacity="0.7" />
    </svg>
  );
}

export default function FeaturedProperties() {
  return (
    <section id="featured-properties" className="section-glow noise-texture py-24 lg:py-32">
      <div className="container-lux">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Portfolio</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            Featured <span className="text-gold-gradient">Properties</span>
          </h2>
          <p className="mt-4 text-muted">
            A hand-picked selection of our most coveted residences.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProperties.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.12}>
              <article className="group glass-card overflow-hidden rounded-2xl transition-all duration-500 hover:-translate-y-2 hover:shadow-card-lift">
                <div
                  className="relative h-52 overflow-hidden"
                  style={{ background: p.gradient }}
                >
                  <div className="absolute inset-0 p-6 transition-transform duration-700 group-hover:scale-110">
                    <LineArt kind={p.lineArt} />
                  </div>
                  <span className="absolute left-4 top-4 rounded-full border border-gold/40 bg-[#0a0a0b]/70 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-gold-light backdrop-blur-sm">
                    {p.tag}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl">{p.name}</h3>
                    <p className="font-display text-lg text-gold-gradient">{p.price}</p>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted">
                    <span className="flex items-center gap-1.5">
                      <BedDouble size={14} className="text-gold" /> {p.bhk}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Ruler size={14} className="text-gold" /> {p.area}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-gold" /> {p.location}
                    </span>
                  </div>
                  <a
                    href="#enquire"
                    className="mt-6 inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-gold transition-all hover:gap-3.5 hover:text-gold-light"
                  >
                    View Details <ArrowRight size={14} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 text-center">
          <GoldButton variant="outline" href="/contact">
            Schedule a Private Visit
          </GoldButton>
        </Reveal>
      </div>
    </section>
  );
}
