import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useIsTouch } from '../../hooks';

/**
 * Custom two-part cursor: a precise dot that tracks instantly and a soft gold
 * ring that lags with a spring. The ring grows over interactive elements
 * (links, buttons, or anything with [data-cursor]). Hidden on touch devices.
 */
export function Cursor() {
  const isTouch = useIsTouch();
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(true);

  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 300, damping: 30, mass: 0.5 });
  const ringY = useSpring(dotY, { stiffness: 300, damping: 30, mass: 0.5 });

  useEffect(() => {
    if (isTouch) return undefined;

    const move = (e) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
      setHidden(false);
    };
    const over = (e) => {
      const interactive = e.target.closest(
        'a, button, [data-cursor], input, textarea, select, [role="button"]'
      );
      setHovering(Boolean(interactive));
    };
    const leave = () => setHidden(true);

    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over, { passive: true });
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      document.removeEventListener('mouseleave', leave);
    };
  }, [dotX, dotY, isTouch]);

  // Hide the native cursor only when the custom one is active.
  useEffect(() => {
    if (isTouch) return undefined;
    document.documentElement.style.cursor = 'none';
    return () => {
      document.documentElement.style.cursor = '';
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100]"
      style={{ opacity: hidden ? 0 : 1, transition: 'opacity 0.3s' }}
    >
      <motion.div
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-100"
        style={{ x: dotX, y: dotY }}
      />
      <motion.div
        className="fixed left-0 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-300/70 backdrop-invert-0"
        style={{
          x: ringX,
          y: ringY,
          width: hovering ? 52 : 30,
          height: hovering ? 52 : 30,
          backgroundColor: hovering ? 'rgba(201,162,39,0.10)' : 'transparent',
          transition: 'width 0.25s ease, height 0.25s ease, background-color 0.25s ease',
        }}
      />
    </div>
  );
}
