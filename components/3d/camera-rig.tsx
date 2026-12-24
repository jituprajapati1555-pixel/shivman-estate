'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { cameraAt } from '@/data/scene-config';
import { progressStore, smoothed } from '@/lib/progress-store';

export default function CameraRig() {
  const pos = useRef(new THREE.Vector3(0, 2.2, 30));
  const look = useRef(new THREE.Vector3(0, 3, -10));

  useFrame((state, delta) => {
    const target = progressStore.get();
    smoothed.value += (target - smoothed.value) * Math.min(1, delta * 4.5);

    const { pos: p, look: l } = cameraAt(smoothed.value);
    pos.current.lerp(p, Math.min(1, delta * 6));
    look.current.lerp(l, Math.min(1, delta * 6));
    state.camera.position.copy(pos.current);
    state.camera.lookAt(look.current);
  });

  return null;
}
