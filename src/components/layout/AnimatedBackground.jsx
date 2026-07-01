import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks';

/**
 * Fixed, full-viewport ambient backdrop: a deep vignette, two slowly drifting
 * gold orbs, a faint grid, and a film-grain overlay. Purely decorative and
 * GPU-cheap (transform/opacity only). Motion pauses under reduced-motion.
 */
export function AnimatedBackground() {
  const reduced = useReducedMotion();

  const drift = (dur, path) =>
    reduced
      ? {}
      : {
          animate: path,
          transition: { duration: dur, repeat: Infinity, ease: 'easeInOut' },
        };

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-800">
      {/* Base vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-10%,#141318_0%,#0a0a0b_45%,#050506_100%)]" />

      {/* Faint luxe grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,162,39,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(201,162,39,0.6) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(100% 80% at 50% 0%, #000 30%, transparent 80%)',
        }}
      />

      {/* Drifting gold orbs */}
      <motion.div
        className="absolute -left-32 top-[8%] h-[42rem] w-[42rem] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(201,162,39,0.16), transparent 65%)' }}
        {...drift(18, { x: [0, 60, 0], y: [0, 40, 0] })}
      />
      <motion.div
        className="absolute -right-40 top-[45%] h-[38rem] w-[38rem] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(124,97,20,0.18), transparent 65%)' }}
        {...drift(22, { x: [0, -50, 0], y: [0, -60, 0] })}
      />

      {/* Film grain */}
      <div className="absolute inset-0 bg-grain opacity-[0.05] mix-blend-overlay" />
    </div>
  );
}
