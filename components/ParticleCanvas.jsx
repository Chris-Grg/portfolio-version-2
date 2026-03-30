'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function mulberry32(seed) {
  let t = seed >>> 0;
  return function rand() {
    t += 0x6d2b79f5;
    let x = t;
    x = Math.imul(x ^ (x >>> 15), x | 1);
    x ^= x + Math.imul(x ^ (x >>> 7), x | 61);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function Particles({ count = 150 }) {
  const meshRef = useRef();

  const particles = useMemo(() => {
    const rand = mulberry32(0x1f2e3d4c ^ count);
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (rand() - 0.5) * 20;
      positions[i * 3 + 1] = (rand() - 0.5) * 12;
      positions[i * 3 + 2] = (rand() - 0.5) * 6;
      speeds[i] = 0.002 + rand() * 0.006;
      sizes[i] = 1.5 + rand() * 3;
    }

    return { positions, speeds, sizes };
  }, [count]);

  const timeRef = useRef(0);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const positions = meshRef.current.geometry.attributes.position.array;
    
    // Accumulate time locally to avoid THREE.Clock deprecation warning
    timeRef.current += delta;
    const time = timeRef.current;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      positions[i3] += particles.speeds[i] * 0.3;
      positions[i3 + 1] += Math.sin(time * 0.5 + i) * 0.001;

      // wrap around
      if (positions[i3] > 10) positions[i3] = -10;
    }

    meshRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={particles.sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={2}
        color="#ffffff"
        transparent
        opacity={0.2}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function ParticleCanvas() {
  return (
    <div className="start-particles">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        style={{ background: 'transparent' }}
        gl={{ alpha: true, antialias: false }}
      >
        <Particles />
      </Canvas>
    </div>
  );
}
