'use client';

import { GLTFLoader } from 'three-stdlib';
import { USE_GLB_MODEL, GLB_MODEL_URL } from '@/data/scene-config';
import Entrance from './entrance';
import Tower from './tower';
import Lobby, { Corridor, LivingRoom } from './interior';
import { InfinityPool, Gym, Clubhouse } from './amenities';
import Terrace from './terrace';
import EnvironmentRig from './environment';
import { useLoader } from '@react-three/fiber';

function GlbModel() {
  const gltf = useLoader(GLTFLoader, GLB_MODEL_URL);
  return <primitive object={gltf.scene} />;
}

export default function Scene() {
  if (USE_GLB_MODEL) {
    return (
      <>
        <EnvironmentRig />
        <GlbModel />
      </>
    );
  }
  return (
    <>
      <EnvironmentRig />
      <Entrance />
      <Tower />
      <Lobby />
      <Corridor />
      <LivingRoom />
      <InfinityPool />
      <Gym />
      <Clubhouse />
      <Terrace />
    </>
  );
}
