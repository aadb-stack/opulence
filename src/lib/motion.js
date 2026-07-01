// ---------------------------------------------------------------------------
// Shared Framer Motion variants + easings. Reusing these keeps the motion
// language consistent (slow, weighted luxe easing) across every section.
// ---------------------------------------------------------------------------

export const EASE_LUXE = [0.16, 1, 0.3, 1];
export const EASE_SOFT = [0.4, 0, 0.2, 1];

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE_LUXE },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 1, ease: EASE_SOFT } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: EASE_LUXE } },
};

// Parent container that staggers its children into view.
export const staggerContainer = (stagger = 0.12, delayChildren = 0.1) => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

// Sensible defaults for `whileInView` so sections reveal once, slightly early.
export const viewport = { once: true, margin: '-80px' };
