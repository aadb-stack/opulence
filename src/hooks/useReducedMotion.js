import { useMediaQuery } from './useMediaQuery';

/**
 * True when the user has requested reduced motion at the OS level.
 * Used to gate 3D auto-motion, parallax, and heavy transitions.
 */
export function useReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}
