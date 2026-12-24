'use client';

import { useEffect, useState } from 'react';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { isLowPower } from '@/data/scene-config';

export default function Effects() {
  const [low, setLow] = useState(false);
  useEffect(() => setLow(isLowPower()), []);
  return (
    <EffectComposer multisampling={0}>
      <Bloom intensity={low ? 0.4 : 0.9} luminanceThreshold={0.32} luminanceSmoothing={0.7} mipmapBlur />
      {!low && <Vignette eskil={false} offset={0.2} darkness={0.72} />}
    </EffectComposer>
  );
}
