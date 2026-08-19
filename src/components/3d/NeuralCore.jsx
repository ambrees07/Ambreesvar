import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

function FloatingParticles({ mouseX = 0, mouseY = 0, count = 120 }) {
  const ref = useRef();

  const { positions, sizes, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sz = new Float32Array(count);
    const col = new Float32Array(count * 3);
    const indigo = new THREE.Color('#4F46E5');
    const cyan = new THREE.Color('#06B6D4');
    const slate = new THREE.Color('#94A3B8');

    for (let i = 0; i < count; i++) {
      // Spread across a wide area
      pos[i * 3] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 6;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4;
      sz[i] = 0.02 + Math.random() * 0.04;

      // Mix of indigo, cyan, and slate particles
      const pick = Math.random();
      const c = pick < 0.4 ? indigo : pick < 0.65 ? cyan : slate;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, sizes: sz, colors: col };
  }, [count]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.03 + mouseX * 0.15;
    ref.current.rotation.x = Math.sin(t * 0.02) * 0.05 + mouseY * 0.08;

    // Gentle float
    const posAttr = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      const baseY = positions[i * 3 + 1];
      posAttr.array[i * 3 + 1] = baseY + Math.sin(t * 0.5 + i * 0.3) * 0.08;
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
        <bufferAttribute attach="attributes-color" array={colors} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export function NeuralCore({ mouseX = 0, mouseY = 0 }) {
  const reducedMotion = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  if (reducedMotion) {
    return (
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 60% 40%, rgba(79, 70, 229, 0.04) 0%, transparent 60%)',
      }} />
    );
  }

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        dpr={[1, isMobile ? 1.5 : 2]}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true }}
      >
        <FloatingParticles mouseX={mouseX} mouseY={mouseY} count={isMobile ? 60 : 120} />
      </Canvas>
    </div>
  );
}
