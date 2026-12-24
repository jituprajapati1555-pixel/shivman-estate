'use client';

import { Reveal, Counter } from '@/components/ui/reveal';
import { stats, amenities as amenityList } from '@/data/site';

export function Stats() {
  return (
    <section className="section-navy noise-texture py-24 lg:py-28">
      <div className="container-lux">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Why Shivam Estate</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            Built on <span className="text-gold-gradient">Trust</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="text-center">
              <div className="glass-card rounded-2xl px-4 py-10">
                <p className="font-display text-4xl text-gold-gradient sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-3 text-[11px] uppercase tracking-[0.25em] text-muted">
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AmenitiesGrid() {
  return (
    <section id="amenities" className="section-emerald noise-texture py-24 lg:py-32">
      <div className="container-lux">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Resident Experiences</p>
          <h2 className="mt-3 font-display text-4xl sm:text-5xl">
            World-Class <span className="text-gold-gradient">Amenities</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {amenityList.map((a, i) => (
            <Reveal key={a.title} delay={(i % 4) * 0.08}>
              <div className="group glass-card h-full rounded-2xl p-6 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-gold-glow">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold transition-all group-hover:bg-gold/20">
                  <a.icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-lg">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
