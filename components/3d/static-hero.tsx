export default function StaticHero() {
  const windows = Array.from({ length: 80 }, (_, i) => ({
    on: (i * 37) % 5 < 2,
    floor: Math.floor(i / 10),
    col: i % 10,
  }));
  return (
    <section className="noise-texture relative flex h-screen items-center justify-center overflow-hidden bg-[#060b18]">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #030512 0%, #0a1226 45%, #3d2410 78%, #8a4a1a 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/2 opacity-40"
        style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 100%, rgba(212,175,55,0.35), transparent 70%)' }}
      />
      {/* Building silhouette with lit windows */}
      <div className="relative mt-24 h-[58vh] w-40 sm:w-52">
        <div className="absolute inset-0 rounded-t-lg bg-[#08080c]/95 shadow-[0_0_80px_rgba(212,175,55,0.15)]" />
        <div className="absolute inset-x-2 top-4 bottom-2 grid grid-cols-5 gap-1.5">
          {windows.map((w, i) => (
            <div
              key={i}
              className="rounded-[2px]"
              style={{
                background: w.on ? 'rgba(255,190,110,0.9)' : 'rgba(120,140,190,0.10)',
                boxShadow: w.on ? '0 0 8px rgba(255,190,110,0.7)' : 'none',
              }}
            />
          ))}
        </div>
        <div className="absolute -top-3 left-1/2 h-4 w-24 -translate-x-1/2 rounded-sm bg-gold shadow-gold-glow" />
      </div>
      {/* Skyline silhouettes */}
      <div className="absolute bottom-0 flex w-full items-end justify-center gap-3 opacity-70">
        {[60, 110, 80, 150, 95, 130, 70].map((h, i) => (
          <div key={i} className="w-10 bg-[#05050a] sm:w-16" style={{ height: h }} />
        ))}
      </div>
      <div className="absolute bottom-10 z-10 text-center">
        <p className="eyebrow">Shivam Estate Presents</p>
        <h1 className="mt-3 px-4 font-display text-4xl sm:text-6xl">
          Where <span className="text-gold-gradient">Luxury Meets Legacy</span>
        </h1>
      </div>
    </section>
  );
}
