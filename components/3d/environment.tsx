'use client';

import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Environment, Stars } from '@react-three/drei';
import { smoothed } from '@/lib/progress-store';

const skyVertex = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const skyFragment = /* glsl */ `
  uniform float uNight;
  varying vec3 vPos;
  void main() {
    float h = clamp(normalize(vPos).y * 0.5 + 0.5, 0.0, 1.0);
    vec3 duskTop = vec3(0.03, 0.05, 0.15);
    vec3 duskHor = vec3(0.85, 0.40, 0.14);
    vec3 nightTop = vec3(0.008, 0.012, 0.045);
    vec3 nightHor = vec3(0.05, 0.075, 0.16);
    vec3 top = mix(duskTop, nightTop, uNight);
    vec3 hor = mix(duskHor, nightHor, uNight);
    vec3 col = mix(hor, top, pow(h, 1.35));
    col += (1.0 - uNight) * vec3(1.0, 0.55, 0.22) * exp(-pow(h * 3.6, 2.0)) * 0.9;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function SkyDome() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uNight: { value: 0 } }), []);

  useFrame(() => {
    if (matRef.current) {
      matRef.current.uniforms.uNight.value = THREE.MathUtils.clamp(
        smoothed.value * 1.6,
        0,
        1
      );
    }
  });

  return (
    <mesh>
      <sphereGeometry args={[360, 32, 24]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={skyVertex}
        fragmentShader={skyFragment}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
        fog={false}
      />
    </mesh>
  );
}

export default function EnvironmentRig() {
  return (
    <>
      <fog attach="fog" args={['#0a0b10', 40, 300]} />
      <SkyDome />
      <Stars radius={220} depth={60} count={2600} factor={3.2} saturation={0} fade speed={0.6} />

      <ambientLight intensity={0.28} color="#8fa3c7" />
      <directionalLight position={[-60, 45, 40]} intensity={0.5} color="#ffb26b" />
      <directionalLight position={[40, 60, -60]} intensity={0.3} color="#5a6fa8" />

      {/* Procedural environment map for glass / gold reflections */}
      <Environment resolution={64} frames={1}>
        <mesh scale={120}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial color="#14141c" side={THREE.BackSide} />
        </mesh>
        <mesh position={[0, 8, 90]} scale={[90, 22, 1]}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial color="#ff8a3c" />
        </mesh>
        <mesh position={[30, 45, -60]} scale={10}>
          <sphereGeometry args={[1, 12, 12]} />
          <meshBasicMaterial color="#ffd98a" />
        </mesh>
      </Environment>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[10, -0.05, -40]}>
        <circleGeometry args={[320, 48]} />
        <meshStandardMaterial color="#08080a" roughness={0.95} metalness={0} />
      </mesh>
    </>
  );
}
