import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useIsTouch, useReducedMotion } from '../../hooks';

/**
 * Wraps a child so it is gently "pulled" toward the pointer while hovered — a
 * premium magnetic effect for CTAs. No-ops on touch / reduced-motion.
 */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null);
  const isTouch = useIsTouch();
  const reduced = useReducedMotion();
  const disabled = isTouch || reduced;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 180, damping: 15, mass: 0.3 });

  const handleMove = (e) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={disabled ? undefined : { x: sx, y: sy }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
