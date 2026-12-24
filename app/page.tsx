'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import Preloader from '@/components/ui/preloader';
import FeaturedProperties from '@/components/sections/featured-properties';
import { Stats, AmenitiesGrid } from '@/components/sections/stats-amenities';
import Gallery from '@/components/sections/gallery';
import { Testimonials, FinalCTA } from '@/components/sections/testimonials-cta';
import StaticHero from '@/components/3d/static-hero';

const Walkthrough = dynamic(() => import('@/components/3d/walkthrough'), {
  ssr: false,
  loading: () => <div className="h-screen bg-[#0a0a0b]" />,
});

export default function HomePage() {
  const [reduced, setReduced] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  return (
    <>
      <Preloader />
      {mounted && reduced ? (
        <StaticHero />
      ) : (
        <Walkthrough />
      )}
      <FeaturedProperties />
      <Stats />
      <AmenitiesGrid />
      <Gallery />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
