import { useEffect, useRef } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

/**
 * Tracks the pointer as normalized motion values in the range [-0.5, 0.5]
 * (relative to viewport center), smoothed with a spring. Ideal for parallax.
 *
 * Returns springy `{ x, y }` motion values plus raw refs for imperative reads.
 */
export function useMousePosition({ stiffness = 60, damping = 20 } = {}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness, damping });
  const sy = useSpring(y, { stiffness, damping });
  const raw = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      raw.current = { x: nx, y: ny };
      x.set(nx);
      y.set(ny);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [x, y]);

  return { x: sx, y: sy, raw };
}
