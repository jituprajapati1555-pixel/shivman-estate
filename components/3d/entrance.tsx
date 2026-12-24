'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { smoothed } from '@/lib/progress-store';
import { makeSignTexture } from './canvas-textures';

function Lamp({ position }: { position: [number, number, number] }) {
  const light = useRef<THREE.PointLight>(null);
  return (
    <group position={position}>
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[0.05, 0.08, 2.6, 8]} />
        <meshStandardMaterial color="#1a1a1e" roughness={0.6} metalness={0.7} />
      </mesh>
      <mesh position={[0, 2.75, 0]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial
          color="#ffe9b0"
          emissive="#ffca6a"
          emissiveIntensity={2.4}
        />
      </mesh>
      <pointLight ref={light} position={[0, 2.75, 0]} color="#ffc76a" intensity={7} distance={11} decay={2} />
    </group>
  );
}

function GateDoor({ side }: { side: -1 | 1 }) {
  const group = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!group.current) return;
    const open = THREE.MathUtils.smoothstep(smoothed.value, 0.02, 0.12);
    group.current.rotation.y = side * open * 1.35;
  });
  const bars = 6;
  return (
    <group ref={group} position={[side * 2.6, 0, 0]}>
      <mesh position={[0, 1.6, 0]}>
        <boxGeometry args={[0.12, 3.2, 0.12]} />
        <meshStandardMaterial color="#c9a24a" metalness={1} roughness={0.3} />
      </mesh>
      {Array.from({ length: bars }).map((_, i) => (
        <mesh key={i} position={[side * (0.35 + i * 0.42), 1.75, 0]}>
          <cylinderGeometry args={[0.045, 0.045, 3.5, 6]} />
          <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.28} emissive="#5a4210" emissiveIntensity={0.25} />
        </mesh>
      ))}
    </group>
  );
}

function Palm({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const fronds = 7;
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 2.6, 0]}>
        <cylinderGeometry args={[0.09, 0.18, 5.2, 7]} />
        <meshStandardMaterial color="#3d2f22" roughness={0.9} />
      </mesh>
      {Array.from({ length: fronds }).map((_, i) => {
        const a = (i / fronds) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 1.15, 5.15, Math.sin(a) * 1.15]} rotation={[0.75, -a, 0]}>
            <coneGeometry args={[0.32, 2.6, 4]} />
            <meshStandardMaterial color="#1d4030" roughness={0.85} />
          </mesh>
        );
      })}
    </group>
  );
}

function Hedge({ position, scale }: { position: [number, number, number]; scale: [number, number, number] }) {
  return (
    <mesh position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#123526" roughness={0.95} />
    </mesh>
  );
}

export default function Entrance() {
  const signTex = useMemo(() => makeSignTexture(), []);

  return (
    <group position={[0, 0, 0]}>
      {/* Driveway */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 8]}>
        <planeGeometry args={[10, 46]} />
        <meshStandardMaterial color="#141416" roughness={0.7} metalness={0.1} />
      </mesh>
      {[-4.8, 4.8].map((x) => (
        <mesh key={x} position={[x, 0.06, 8]}>
          <boxGeometry args={[0.25, 0.12, 46]} />
          <meshStandardMaterial color="#d4af37" emissive="#8a6a1f" emissiveIntensity={0.9} />
        </mesh>
      ))}

      {/* Gate pillars */}
      {[-6.4, 6.4].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 2.6, 0]}>
            <boxGeometry args={[1.7, 5.2, 1.7]} />
            <meshStandardMaterial color="#2a2a30" roughness={0.85} />
          </mesh>
          <mesh position={[0, 5.45, 0]}>
            <boxGeometry args={[2.1, 0.35, 2.1]} />
            <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.3} emissive="#3a2c08" emissiveIntensity={0.4} />
          </mesh>
          <mesh position={[0, 3.4, 0.9]}>
            <sphereGeometry args={[0.18, 12, 12]} />
            <meshStandardMaterial color="#ffe9b0" emissive="#ffca6a" emissiveIntensity={2.6} />
          </mesh>
          <pointLight position={[0, 3.4, 1.2]} color="#ffc76a" intensity={9} distance={13} decay={2} />
        </group>
      ))}

      {/* Sign wall above gate */}
      <mesh position={[0, 5.6, -0.2]}>
        <boxGeometry args={[11, 1.6, 0.5]} />
        <meshStandardMaterial color="#101014" roughness={0.8} />
      </mesh>
      <mesh position={[0, 5.6, 0.09]}>
        <planeGeometry args={[10.2, 1.35]} />
        <meshBasicMaterial map={signTex} toneMapped={false} />
      </mesh>
      <pointLight position={[0, 5.6, 2]} color="#ffd98a" intensity={6} distance={10} decay={2} />

      {/* Gates */}
      <GateDoor side={-1} />
      <GateDoor side={1} />

      {/* Palms + hedges along driveway */}
      {[-8.2, 8.2].map((x) => (
        <group key={x}>
          <Palm position={[x, 0, 12]} scale={1.05} />
          <Palm position={[x, 0, 3]} scale={0.92} />
          <Palm position={[x, 0, -6]} scale={1} />
          <Hedge position={[x - Math.sign(x) * 0.6, 0.35, 16]} scale={[0.9, 0.7, 3]} />
          <Hedge position={[x - Math.sign(x) * 0.6, 0.35, 7.5]} scale={[0.9, 0.7, 3]} />
        </group>
      ))}

      {/* Garden lamps */}
      {[-7.4, 7.4].map((x) =>
        [16, 7, -2].map((z) => <Lamp key={`${x}-${z}`} position={[x, 0, z]} />)
      )}
    </group>
  );
}
