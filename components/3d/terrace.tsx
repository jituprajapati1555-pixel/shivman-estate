'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { smoothed } from '@/lib/progress-store';

const TERRACE: [number, number, number] = [10, 45.7, -95];

export default function Terrace() {
  const lightsRef = useRef<THREE.Group>(null);
  const bulbs = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return [Math.cos(a) * 4.2, Math.sin(a) * 3.6] as [number, number];
      }),
    []
  );

  useFrame(({ clock }) => {
    const on = THREE.MathUtils.smoothstep(smoothed.value, 0.72, 0.8);
    if (lightsRef.current) {
      lightsRef.current.children.forEach((c, i) => {
        const mat = (c as THREE.Mesh).material as THREE.MeshStandardMaterial;
        if (mat) mat.emissiveIntensity = 0.4 + on * (1.8 + Math.sin(clock.elapsedTime * 2 + i) * 0.4);
      });
    }
  });

  return (
    <group position={TERRACE}>
      {/* Deck */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]}>
        <planeGeometry args={[8.4, 7.4]} />
        <meshStandardMaterial color="#1c1712" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Railing */}
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[8.4, 0.06, 7.4]} />
        <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.3} transparent opacity={0.5} />
      </mesh>
      {/* Fire pit */}
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.7, 0.8, 0.6, 16]} />
          <meshStandardMaterial color="#2a2a30" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.75, 0]}>
          <coneGeometry args={[0.35, 0.6, 10]} />
          <meshStandardMaterial color="#ffb347" emissive="#ff8a2a" emissiveIntensity={2.4} transparent opacity={0.9} />
        </mesh>
        <pointLight position={[0, 1.4, 0]} color="#ff9a4a" intensity={26} distance={16} decay={2} />
      </group>
      {/* Perimeter string lights */}
      <group ref={lightsRef}>
        {bulbs.map(([x, z], i) => (
          <mesh key={i} position={[x, 2.1, z]}>
            <sphereGeometry args={[0.09, 8, 8]} />
            <meshStandardMaterial color="#ffe9b0" emissive="#ffca6a" emissiveIntensity={1} />
          </mesh>
        ))}
      </group>
      {/* Lounge seating ring */}
      {bulbs.slice(0, 4).map(([x, z], i) => (
        <mesh key={`s${i}`} position={[x * 0.45, 0.3, z * 0.45]}>
          <boxGeometry args={[1.1, 0.5, 1.1]} />
          <meshStandardMaterial color="#4a3a22" roughness={0.9} />
        </mesh>
      ))}
      <pointLight position={[0, 3.4, 0]} color="#ffdca0" intensity={20} distance={18} decay={2} />
      <Sparkles count={60} scale={[10, 6, 9]} position={[0, 2, 0]} size={2} speed={0.3} color="#f6e3a1" />
    </group>
  );
}
