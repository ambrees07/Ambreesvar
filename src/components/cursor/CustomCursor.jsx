import React from 'react';
import { motion } from 'framer-motion';
import { useMousePosition } from '../../hooks/useMousePosition';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function CustomCursor() {
  const { x, y } = useMousePosition();
  const reducedMotion = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

  if (isMobile || reducedMotion || x === 0) return null;

  return (
    <>
      <motion.div
        animate={{ x: x - 4, y: y - 4 }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.1 }}
        style={{
          position: 'fixed', top: 0, left: 0, width: '8px', height: '8px',
          background: 'var(--accent)', borderRadius: '50%',
          pointerEvents: 'none', zIndex: 9999,
          mixBlendMode: 'multiply',
        }}
      />
      <motion.div
        animate={{ x: x - 20, y: y - 20 }}
        transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.5 }}
        style={{
          position: 'fixed', top: 0, left: 0, width: '40px', height: '40px',
          border: '1px solid rgba(79, 70, 229, 0.3)', borderRadius: '50%',
          pointerEvents: 'none', zIndex: 9998,
        }}
      />
    </>
  );
}
