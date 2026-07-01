import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { useReducedMotion } from '../../hooks';

const LenisContext = createContext(null);

/** Access the shared Lenis instance (may be null when reduced-motion is on). */
export const useLenisInstance = () => useContext(LenisContext);

/**
 * Wraps the app in Lenis smooth scrolling and drives it from a single rAF loop.
 * Disabled entirely for users who prefer reduced motion (native scroll is kept).
 * Also intercepts in-page hash links so anchors scroll smoothly.
 */
export function SmoothScroll({ children }) {
  const reduced = useReducedMotion();
  const [lenis, setLenis] = useState(null);
  const rafRef = useRef();

  useEffect(() => {
    if (reduced) return undefined;

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    setLenis(instance);

    const raf = (time) => {
      instance.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    };
    rafRef.current = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafRef.current);
      instance.destroy();
      setLenis(null);
    };
  }, [reduced]);

  // Smooth-scroll in-page anchor links via Lenis (falls back to native).
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -80, duration: 1.3 });
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      history.replaceState(null, '', id);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [lenis]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
