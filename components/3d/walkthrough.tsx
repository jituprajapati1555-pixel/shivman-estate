'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { progressStore } from '@/lib/progress-store';
import { SCROLL_LENGTH_VH } from '@/data/scene-config';
import { heroCopy } from '@/data/walkthrough';
import WalkthroughOverlays from './walkthrough-overlays';
import StaticHero from './static-hero';
import { Canvas } from '@react-three/fiber';

const Scene = dynamic(() => import('./scene'), { ssr: false });
const CameraRig = dynamic(() => import('./camera-rig'), { ssr: false });
const Effects = dynamic(() => import('./effects'), { ssr: false });

function StaticReducedMotionHero() {
  return <StaticHero />;
}

export default function Walkthrough() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    setReady(true);
  }, []);

  useEffect(() => {
    if (reduced || !ready) return;
    gsap.registerPlugin(ScrollTrigger);
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: `+=${SCROLL_LENGTH_VH}vh`,
      pin: true,
      pinSpacing: true,
      scrub: 1,
      onUpdate: (self) => progressStore.set(self.progress),
    });
    return () => trigger.kill();
  }, [reduced, ready]);

  if (!ready) return <div ref={sectionRef} className="h-screen bg-[#0a0a0b]" />;

  if (reduced) return <StaticReducedMotionHero />;

  return (
    <div ref={sectionRef} className="relative h-screen overflow-hidden">
      <div className="absolute inset-0">
        <Scene3DWrapper />
      </div>
      {/* Opening headline */}
      <div className="pointer-events-none fixed inset-x-0 top-[22%] z-20 text-center">
        <p className="eyebrow">{heroCopy.eyebrow}</p>
        <h1 className="mt-3 px-4 font-display text-4xl sm:text-6xl lg:text-7xl">
          {heroCopy.title.split(' ').slice(0, 2).join(' ')}{' '}
          <span className="text-gold-gradient">
            {heroCopy.title.split(' ').slice(2).join(' ')}
          </span>
        </h1>
      </div>
      <WalkthroughOverlays />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-32 bg-gradient-to-b from-transparent to-[#0a0a0b]" />
    </div>
  );
}

function Scene3DWrapper() {
  return (
    <SceneFallback>
      <Scene />
      <CameraRig />
      <Effects />
    </SceneFallback>
  );
}

function SceneFallback({ children }: { children: React.ReactNode }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ fov: 60, near: 0.1, far: 800, position: [0, 2.2, 30] }}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      {children}
    </Canvas>
  );
}
