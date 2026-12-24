'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { makeWaterNormalCanvas } from './canvas-textures';

const POOL: [number, number, number] = [22, 0, -90];

function WaterMaterial({ size }: { size: [number, number] }) {
  const normal = useMemo(() => {
    const t = makeWaterNormalCanvas();
    t.repeat.set(size[0] / 2, size[1] / 2);
    return t;
  }, [size]);
  useFrame(({ clock }) => {
    normal.offset.x = clock.elapsedTime * 0.02;
    normal.offset.y = clock.elapsedTime * 0.013;
  });
  return (
    <meshStandardMaterial
      color="#0e3a52"
      metalness={0.65}
      roughness={0.12}
      normalMap={normal}
      normalScale={new THREE.Vector2(0.55, 0.55)}
      emissive="#0a2738"
      emissiveIntensity={0.5}
    />
  );
}

export function InfinityPool() {
  return (
    <group position={POOL}>
      {/* Deck */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <planeGeometry args={[18, 14]} />
        <meshStandardMaterial color="#1a1712" roughness={0.5} metalness={0.2} />
      </mesh>
      {/* Pool basin */}
      <mesh position={[0, 0.2, -1]}>
        <boxGeometry args={[11, 0.4, 7]} />
        <meshStandardMaterial color="#0d2a38" roughness={0.8} />
      </mesh>
      {/* Water surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.44, -1]}>
        <planeGeometry args={[10.6, 6.6]} />
        <WaterMaterial size={[10.6, 6.6]} />
      </mesh>
      {/* Infinity edge glow */}
      <mesh position={[0, 0.5, 2.55]}>
        <boxGeometry args={[10.8, 0.12, 0.1]} />
        <meshStandardMaterial color="#7fd0e8" emissive="#5eb8d8" emissiveIntensity={1.6} />
      </mesh>
      <pointLight position={[0, 1.6, 0]} color="#5eb8d8" intensity={16} distance={18} decay={2} />
      {/* Pool lamps */}
      {[-4, 0, 4].map((x) => (
        <group key={x} position={[x, 0, 5]}>
          <mesh position={[0, 0.9, 0]}>
            <cylinderGeometry args={[0.05, 0.07, 1.8, 8]} />
            <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.3} />
          </mesh>
          <mesh position={[0, 1.9, 0]}>
            <sphereGeometry args={[0.16, 10, 10]} />
            <meshStandardMaterial color="#ffe9b0" emissive="#ffca6a" emissiveIntensity={2.4} />
          </mesh>
          <pointLight position={[0, 1.9, 0]} color="#ffc76a" intensity={6} distance={8} decay={2} />
        </group>
      ))}
    </group>
  );
}

export function Gym() {
  return (
    <group position={[30, 0, -98]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <planeGeometry args={[12, 10]} />
        <meshStandardMaterial color="#14161a" roughness={0.6} metalness={0.3} />
      </mesh>
      <mesh position={[0, 2.6, -5]}>
        <boxGeometry args={[12, 0.3, 10]} />
        <meshStandardMaterial color="#0d0d11" roughness={0.9} />
      </mesh>
      {[-5.8, 5.8].map((x) => (
        <mesh key={x} position={[x, 1.3, 0]}>
          <boxGeometry args={[0.3, 2.6, 10]} />
          <meshStandardMaterial color="#1a1c22" roughness={0.85} />
        </mesh>
      ))}
      {/* Treadmill */}
      <group position={[-3, 0, -1]}>
        <mesh position={[0, 0.35, 0]}>
          <boxGeometry args={[1, 0.3, 2.2]} />
          <meshStandardMaterial color="#22242c" roughness={0.5} metalness={0.4} />
        </mesh>
        <mesh position={[0, 0.9, -1]}>
          <boxGeometry args={[0.9, 1, 0.12]} />
          <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.35} />
        </mesh>
      </group>
      {/* Weights rack */}
      <group position={[2.5, 0, -1]}>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[2.4, 0.14, 0.7]} />
          <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.3} />
        </mesh>
        {[-0.9, -0.3, 0.3, 0.9].map((x) => (
          <mesh key={x} position={[x, 0.85, 0]}>
            <torusGeometry args={[0.32, 0.11, 10, 18]} />
            <meshStandardMaterial color="#16161a" roughness={0.6} metalness={0.5} />
          </mesh>
        ))}
      </group>
      {/* Bench press */}
      <group position={[0, 0, 2.6]}>
        <mesh position={[0, 0.55, 0]}>
          <boxGeometry args={[1.6, 0.16, 0.55]} />
          <meshStandardMaterial color="#2a2c34" roughness={0.6} />
        </mesh>
        <mesh position={[0, 1.05, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.05, 0.05, 2.2, 8]} />
          <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.3} />
        </mesh>
      </group>
      <pointLight position={[0, 2.4, 0]} color="#e8f0ff" intensity={12} distance={14} decay={2} />
    </group>
  );
}

export function Clubhouse() {
  return (
    <group position={[27, 0, -110]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
        <planeGeometry args={[13, 10]} />
        <meshStandardMaterial color="#171310" roughness={0.55} metalness={0.25} />
      </mesh>
      <mesh position={[0, 2.7, -5]}>
        <boxGeometry args={[13, 0.3, 10]} />
        <meshStandardMaterial color="#0d0d11" roughness={0.9} />
      </mesh>
      {/* Lounge seating */}
      <group position={[-3, 0, 0]}>
        <mesh position={[0, 0.42, 0]}>
          <boxGeometry args={[3.6, 0.5, 1.5]} />
          <meshStandardMaterial color="#4a3a22" roughness={0.9} />
        </mesh>
        <mesh position={[0, 0.9, -0.65]}>
          <boxGeometry args={[3.6, 0.85, 0.3]} />
          <meshStandardMaterial color="#4a3a22" roughness={0.9} />
        </mesh>
      </group>
      {/* Bar counter */}
      <group position={[4, 0, -2]}>
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[3, 1.2, 1]} />
          <meshStandardMaterial color="#221a10" roughness={0.4} metalness={0.3} />
        </mesh>
        <mesh position={[0, 1.23, 0]}>
          <boxGeometry args={[3.2, 0.08, 1.2]} />
          <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.25} />
        </mesh>
        {/* Bottle shelf glow */}
        <mesh position={[0, 2, 0]}>
          <boxGeometry args={[2.6, 0.06, 0.3]} />
          <meshStandardMaterial color="#f6e3a1" emissive="#d4af37" emissiveIntensity={2} />
        </mesh>
      </group>
      {/* Wall strip lights */}
      {[-4, 0, 4].map((z) => (
        <mesh key={z} position={[-6.4, 1.9, z]}>
          <boxGeometry args={[0.05, 1.4, 0.08]} />
          <meshStandardMaterial color="#f6e3a1" emissive="#d4af37" emissiveIntensity={2.2} />
        </mesh>
      ))}
      <pointLight position={[0, 2.4, 0]} color="#ffdca0" intensity={14} distance={15} decay={2} />
    </group>
  );
}
