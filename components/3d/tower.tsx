'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import { makeWindowsTexture } from './canvas-textures';
import { smoothed } from '@/lib/progress-store';

const FLOORS = 22;
const TOWER_POS: [number, number, number] = [10, 0, -95];

function Balconies() {
  const floors = FLOORS;
  return (
    <group>
      {Array.from({ length: floors }).map((_, f) => (
        <group key={f} position={[0, 2 + f * 2.1, 0]}>
          <mesh position={[0, 0, 3.35]}>
            <boxGeometry args={[7.6, 0.18, 1.6]} />
            <meshStandardMaterial color="#26262c" roughness={0.8} />
          </mesh>
          <mesh position={[0, 0.5, 4.12]}>
            <boxGeometry args={[7.6, 0.9, 0.07]} />
            <meshStandardMaterial
              color="#d4af37"
              metalness={1}
              roughness={0.35}
              transparent
              opacity={0.55}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function TowerBody() {
  const glassRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const winTex = useMemo(() => makeWindowsTexture(), []);
  const winTexClone = useMemo(() => {
    const t = winTex.clone();
    t.needsUpdate = true;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4, 1);
    return t;
  }, [winTex]);

  useFrame(() => {
    const night = THREE.MathUtils.clamp(smoothed.value * 1.4, 0, 1);
    if (glassRef.current) glassRef.current.opacity = 0.5 + night * 0.25;
  });

  return (
    <group position={TOWER_POS}>
      {/* Core */}
      <mesh position={[0, 24, 0]}>
        <boxGeometry args={[7.2, 46, 6.4]} />
        <meshStandardMaterial color="#1b1b21" roughness={0.7} metalness={0.35} />
      </mesh>

      {/* Glass facade */}
      <mesh position={[0, 24, 0.06]}>
        <boxGeometry args={[7.4, 45.4, 6.6]} />
        <meshPhysicalMaterial
          ref={glassRef}
          color="#0e1c2e"
          metalness={0.35}
          roughness={0.08}
          transmission={0.65}
          thickness={0.6}
          transparent
          opacity={0.6}
          envMapIntensity={1.4}
        />
      </mesh>

      {/* Emissive window strips */}
      <mesh position={[0, 24, 3.42]}>
        <planeGeometry args={[7, 44]} />
        <meshBasicMaterial map={winTexClone} toneMapped={false} transparent opacity={0.95} />
      </mesh>
      <mesh position={[3.73, 24, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[6, 44]} />
        <meshBasicMaterial map={winTexClone} toneMapped={false} transparent opacity={0.95} />
      </mesh>

      {/* Stone columns */}
      {[-3.3, 3.3].map((x) => (
        <mesh key={x} position={[x, 24, 3.6]}>
          <boxGeometry args={[0.7, 46, 0.7]} />
          <meshStandardMaterial color="#2e2e35" roughness={0.85} />
        </mesh>
      ))}

      <Balconies />

      {/* Rooftop crown */}
      <mesh position={[0, 47.4, 0]}>
        <boxGeometry args={[7.8, 0.6, 7]} />
        <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.3} emissive="#8a6a1f" emissiveIntensity={1.4} />
      </mesh>
      <pointLight position={[0, 49, 0]} color="#ffd98a" intensity={60} distance={40} decay={2} />
      <mesh position={[0, 49.5, 0]}>
        <boxGeometry args={[3.4, 2.6, 3]} />
        <meshStandardMaterial color="#101014" roughness={0.8} />
      </mesh>

      {/* Entrance podium + fountain in front of tower */}
      <mesh position={[0, 0.6, 7.4]}>
        <boxGeometry args={[10, 1.2, 6]} />
        <meshStandardMaterial color="#232329" roughness={0.8} />
      </mesh>
      <mesh position={[0, 1.25, 9.4]}>
        <cylinderGeometry args={[1.7, 1.9, 0.5, 24]} />
        <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.3} />
      </mesh>
      <mesh position={[0, 1.52, 9.4]}>
        <cylinderGeometry args={[1.45, 1.45, 0.12, 24]} />
        <meshStandardMaterial color="#1b4a5e" metalness={0.6} roughness={0.15} emissive="#0d2a38" emissiveIntensity={0.6} />
      </mesh>
      <pointLight position={[0, 3, 9.4]} color="#7fd0e8" intensity={8} distance={10} decay={2} />

      <Sparkles count={90} scale={[14, 40, 12]} position={[0, 24, 4]} size={2.4} speed={0.28} color="#f6e3a1" />
    </group>
  );
}

function Skyline() {
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const ref = useRef<THREE.InstancedMesh>(null);
  const count = 70;

  const buildings = useMemo(() => {
    const arr: { x: number; z: number; w: number; d: number; h: number; lit: boolean }[] = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 110 + Math.random() * 120;
      arr.push({
        x: TOWER_POS[0] + Math.cos(angle) * radius,
        z: TOWER_POS[2] + Math.sin(angle) * radius,
        w: 6 + Math.random() * 10,
        d: 6 + Math.random() * 10,
        h: 8 + Math.random() * 42,
        lit: Math.random() < 0.6,
      });
    }
    return arr;
  }, [count]);

  useMemo(() => {
    // Applied in ref callback below.
  }, []);

  return (
    <group>
      <InstancedBuildings buildings={buildings} dummy={dummy} ref={ref} />
      {buildings.filter((b) => b.lit).slice(0, 30).map((b, i) => (
        <pointLight
          key={i}
          position={[b.x, Math.min(b.h * 0.7, 26), b.z]}
          color="#ffb46a"
          intensity={1.4}
          distance={26}
          decay={2}
        />
      ))}
    </group>
  );
}

function InstancedBuildings({
  buildings,
  dummy,
}: {
  buildings: { x: number; z: number; w: number; d: number; h: number }[];
  dummy: THREE.Object3D;
  ref?: React.Ref<THREE.InstancedMesh>;
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  useMemo(() => {
    // set matrices at mount via onUpdate fallback below
  }, []);
  return (
    <instancedMesh
      args={[undefined, undefined, buildings.length]}
      ref={(node: THREE.InstancedMesh | null) => {
        if (node && !node.userData.set) {
          buildings.forEach((b, i) => {
            dummy.position.set(b.x, b.h / 2, b.z);
            dummy.scale.set(b.w, b.h, b.d);
            dummy.updateMatrix();
            node.setMatrixAt(i, dummy.matrix);
          });
          node.instanceMatrix.needsUpdate = true;
          node.userData.set = true;
        }
      }}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#101017" roughness={0.85} metalness={0.2} emissive="#2a1c08" emissiveIntensity={0.35} />
    </instancedMesh>
  );
}

export default function Tower() {
  return (
    <>
      <TowerBody />
      <Skyline />
    </>
  );
}
