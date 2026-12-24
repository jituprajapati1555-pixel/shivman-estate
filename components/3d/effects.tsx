
'use client';

import { useEffect, useState } from 'react';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { isLowPower } from '@/data/scene-config';

export default function Effects() {
  const [low, setLow] = useState(false);

  useEffect(() => {
    setLow(isLowPower());
  }, []);

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={low ? 0.4 : 0.9}
        luminanceThreshold={0.32}
        luminanceSmoothing={0.7}
        mipmapBlur
      />

      <Vignette
        eskil={false}
        offset={low ? 0 : 0.2}
        darkness={low ? 0 : 0.72}
      />
    </EffectComposer>
  );
}
