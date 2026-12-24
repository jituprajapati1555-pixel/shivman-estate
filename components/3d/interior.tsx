'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { MeshReflectorMaterial } from '@react-three/drei';
import { makeWaterNormalCanvas } from './canvas-textures';
import { smoothed } from '@/lib/progress-store';

const LOBBY: [number, number, number] = [0, 0, -40];

function Chandelier() {
  const ref = useRef<THREE.Group>(null);
  const crystals = useMemo(
    () =>
      Array.from({ length: 40 }, () => ({
        r: Math.random() * 1.4,
        a: Math.random() * Math.PI * 2,
        y: Math.random() * 2.4,
        s: 0.07 + Math.random() * 0.1,
      })),
    []
  );
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.12;
  });
  return (
    <group ref={ref} position={[LOBBY[0], 7.2, LOBBY[2] - 2]}>
      {crystals.map((c, i) => (
        <mesh key={i} position={[Math.cos(c.a) * c.r, c.y, Math.sin(c.a) * c.r]}>
          <sphereGeometry args={[c.s, 8, 8]} />
          <meshStandardMaterial color="#fff3d0" emissive="#ffd98a" emissiveIntensity={3} />
        </mesh>
      ))}
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh key={`c${i}`} position={[Math.cos(a) * 1.2, -0.6, Math.sin(a) * 1.2]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.08, 0.7, 6]} />
            <meshStandardMaterial color="#ffe9b0" emissive="#ffca6a" emissiveIntensity={2.2} />
          </mesh>
        );
      })}
      <pointLight color="#ffd98a" intensity={55} distance={26} decay={2} />
    </group>
  );
}

function Reception() {
  return (
    <group position={[0, 0, LOBBY[2] - 8]}>
      <mesh position={[0, 0.55, 0]}>
        <boxGeometry args={[4.4, 1.1, 1.2]} />
        <meshStandardMaterial color="#f0ead9" roughness={0.25} metalness={0.1} />
      </mesh>
      <mesh position={[0, 1.13, 0]}>
        <boxGeometry args={[4.6, 0.07, 1.4]} />
        <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.25} />
      </mesh>
      <mesh position={[0, 1.7, -0.4]}>
        <boxGeometry args={[0.5, 1.2, 0.1]} />
        <meshStandardMaterial color="#101014" roughness={0.6} />
      </mesh>
      <pointLight position={[0, 2.4, 0]} color="#ffdca0" intensity={9} distance={9} decay={2} />
    </group>
  );
}

export default function Lobby() {
  return (
    <group position={LOBBY}>
      {/* Marble reflective floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <planeGeometry args={[22, 22]} />
        <MeshReflectorMaterial
          blur={[280, 90]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={12}
          roughness={0.85}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.3}
          color="#101012"
          metalness={0.55}
          mirror={0.7}
        />
      </mesh>

      {/* Double-height walls + ceiling */}
      <mesh position={[0, 4, -11]}>
        <boxGeometry args={[22, 8.4, 0.5]} />
        <meshStandardMaterial color="#141419" roughness={0.85} />
      </mesh>
      {[-11, 11].map((x) => (
        <mesh key={x} position={[x, 4, 0]}>
          <boxGeometry args={[0.5, 8.4, 22]} />
          <meshStandardMaterial color="#141419" roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[0, 8.3, 0]}>
        <boxGeometry args={[22, 0.4, 22]} />
        <meshStandardMaterial color="#0d0d11" roughness={0.9} />
      </mesh>

      {/* Pillars with gold trim */}
      {[-8.4, -2.8, 2.8, 8.4].map((x) => (
        <group key={x} position={[x, 0, -4]}>
          <mesh position={[0, 4, 0]}>
            <boxGeometry args={[0.9, 8, 0.9]} />
            <meshStandardMaterial color="#e8e2d2" roughness={0.35} />
          </mesh>
          <mesh position={[0, 4, 0.48]}>
            <boxGeometry args={[0.95, 8, 0.05]} />
            <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.3} emissive="#3a2c08" emissiveIntensity={0.5} />
          </mesh>
          <pointLight position={[0, 6.4, 0.6]} color="#ffd98a" intensity={6} distance={8} decay={2} />
        </group>
      ))}

      <Chandelier />
      <Reception />
    </group>
  );
}

export function Corridor() {
  return (
    <group position={[4, 0, -52]}>
      {/* Floor + walls of a gold-lit passage leading to living room */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 6]}>
        <planeGeometry args={[5, 26]} />
        <meshStandardMaterial color="#15151a" roughness={0.4} metalness={0.3} />
      </mesh>
      {[-2.5, 2.5].map((x) => (
        <mesh key={x} position={[x, 1.7, 6]}>
          <boxGeometry args={[0.25, 3.4, 26]} />
          <meshStandardMaterial color="#17171c" roughness={0.85} />
        </mesh>
      ))}
      <mesh position={[0, 3.45, 6]}>
        <boxGeometry args={[5.2, 0.3, 26]} />
        <meshStandardMaterial color="#0d0d11" roughness={0.9} />
      </mesh>
      {/* Gold strip lights along walls */}
      {[-2.34, 2.34].map((x) =>
        Array.from({ length: 7 }).map((_, i) => (
          <mesh key={`${x}-${i}`} position={[x, 2.5, -2 + i * 2.6]}>
            <boxGeometry args={[0.05, 0.08, 1.8]} />
            <meshStandardMaterial color="#f6e3a1" emissive="#d4af37" emissiveIntensity={2.4} />
          </mesh>
        ))
      )}
      <pointLight position={[0, 2.6, 0]} color="#ffd98a" intensity={10} distance={12} decay={2} />
      <pointLight position={[0, 2.6, 10]} color="#ffd98a" intensity={10} distance={12} decay={2} />
    </group>
  );
}

export function LivingRoom() {
  const cityRef = useRef<THREE.Group>(null);
  return (
    <group position={[14, 0, -76]}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <planeGeometry args={[16, 14]} />
        <meshStandardMaterial color="#1a1712" roughness={0.35} metalness={0.25} />
      </mesh>
      {/* Ceiling */}
      <mesh position={[0, 3.6, 0]}>
        <boxGeometry args={[16, 0.3, 14]} />
        <meshStandardMaterial color="#0d0d11" roughness={0.9} />
      </mesh>
      {/* Side wall */}
      <mesh position={[-8, 1.8, 0]}>
        <boxGeometry args={[0.4, 3.6, 14]} />
        <meshStandardMaterial color="#17171c" roughness={0.85} />
      </mesh>

      {/* Floor-to-ceiling glass wall with city lights outside */}
      <mesh position={[7.6, 1.8, 0]}>
        <boxGeometry args={[0.15, 3.6, 14]} />
        <meshPhysicalMaterial color="#0e1c2e" metalness={0.4} roughness={0.06} transmission={0.8} thickness={0.3} transparent opacity={0.4} />
      </mesh>
      <group ref={cityRef} position={[13, 0, 0]}>
        {Array.from({ length: 14 }).map((_, i) => {
          const z = -14 + i * 2;
          const h = 6 + ((i * 37) % 22);
          return (
            <mesh key={i} position={[2 + (i % 3), h / 2, z]}>
              <boxGeometry args={[2.4, h, 1.8]} />
              <meshStandardMaterial
                color="#0c0c12"
                emissive={i % 3 === 0 ? '#ffb46a' : '#31415f'}
                emissiveIntensity={0.5 + ((i * 13) % 7) * 0.1}
              />
            </mesh>
          );
        })}
      </group>
      <pointLight position={[12, 2.5, 0]} color="#8fb0e0" intensity={14} distance={20} decay={2} />

      {/* Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.06, 0]}>
        <planeGeometry args={[7, 5]} />
        <meshStandardMaterial color="#3d2f1f" roughness={0.95} />
      </mesh>

      {/* Sofa */}
      <group position={[-2, 0, 1]}>
        <mesh position={[0, 0.45, 0]}>
          <boxGeometry args={[4.4, 0.55, 1.7]} />
          <meshStandardMaterial color="#cbb98f" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.95, -0.75]}>
          <boxGeometry args={[4.4, 1, 0.35]} />
          <meshStandardMaterial color="#cbb98f" roughness={0.9} />
        </mesh>
        {[-1.5, 0, 1.5].map((x) => (
          <mesh key={x} position={[x, 1.15, -0.7]}>
            <boxGeometry args={[1.1, 0.55, 0.28]} />
            <meshStandardMaterial color="#e3d4a8" roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* Coffee table */}
      <group position={[-2, 0, 3.2]}>
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.85, 0.85, 0.07, 32]} />
          <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.12, 0.16, 0.4, 12]} />
          <meshStandardMaterial color="#1a1a1e" roughness={0.6} />
        </mesh>
      </group>

      {/* Floor lamp */}
      <group position={[-6.8, 0, -4]}>
        <mesh position={[0, 1.5, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 3, 8]} />
          <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.3} />
        </mesh>
        <mesh position={[0, 3.05, 0]}>
          <sphereGeometry args={[0.24, 12, 12]} />
          <meshStandardMaterial color="#ffe9b0" emissive="#ffca6a" emissiveIntensity={2.6} />
        </mesh>
        <pointLight position={[0, 3, 0]} color="#ffc76a" intensity={9} distance={10} decay={2} />
      </group>

      {/* Warm interior lights */}
      <pointLight position={[0, 3.2, 2]} color="#ffdca0" intensity={18} distance={16} decay={2} />
    </group>
  );
}
