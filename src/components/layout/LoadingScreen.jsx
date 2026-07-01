import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_LUXE } from '../../lib/motion';
import { BRAND } from '../../lib/constants';

/**
 * Premium intro overlay. Animates a gold counter from 0→100 while the page
 * settles, then curtains away to reveal the site. Calls `onComplete` once done
 * so the app can trigger its entrance animations.
 */
export function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const DURATION = 1600; // ms

    const tick = (now) => {
      const t = Math.min((now - start) / DURATION, 1);
      // easeOutExpo for a luxurious deceleration
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink-900"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE_LUXE }}
        >
          <motion.div
            className="absolute inset-0 bg-radial-fade"
            initial={{ opacity: 0.4 }}
            animate={{ opacity: [0.4, 0.8, 0.4] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          />

          <div className="relative flex flex-col items-center gap-8">
            <motion.p
              className="text-xs uppercase tracking-luxe text-gold-100"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              {BRAND.shortName}
            </motion.p>

            <motion.h1
              className="text-fluid-md font-semibold"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: EASE_LUXE }}
            >
              <span className="text-ivory">Opulence </span>
              <span className="text-gold">Web Solutions</span>
            </motion.h1>

            {/* Progress bar */}
            <div className="mt-2 flex w-64 flex-col gap-3">
              <div className="h-px w-full overflow-hidden bg-white/10">
                <motion.div
                  className="h-full bg-gold-gradient"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between text-xs tracking-luxe text-muted">
                <span>Curating experience</span>
                <span className="tabular-nums text-gold-100">{progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
