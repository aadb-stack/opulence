import { Suspense, lazy } from 'react';
import { motion, useTransform } from 'framer-motion';
import { ArrowRight, MessageCircle, MousePointer2 } from 'lucide-react';
import { Button, Badge, AnimatedText, GoldText } from '../ui';
import { BRAND, buildWhatsApp } from '../../lib/constants';
import { EASE_LUXE, fadeUp } from '../../lib/motion';
import { useReducedMotion, useIsMobile, useMousePosition } from '../../hooks';

// The heavy 3D payload is code-split and only fetched when the hero decides to
// render it (capable, motion-friendly, non-mobile devices).
const HeroExperience = lazy(() => import('../three/HeroExperience'));

/** Lightweight CSS stand-in shown on mobile / reduced-motion instead of WebGL. */
function StaticOrb() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center">
      <div className="h-72 w-72 rounded-full bg-[radial-gradient(circle_at_35%_30%,#f5d67b,#c9a227_40%,#3a2c08_75%,transparent)] blur-[2px] opacity-80 md:h-[26rem] md:w-[26rem]" />
      <div className="absolute h-72 w-72 rounded-full border border-gold-300/20 md:h-[30rem] md:w-[30rem]" />
    </div>
  );
}

export function Hero() {
  const reduced = useReducedMotion();
  const isMobile = useIsMobile();
  const { x, y } = useMousePosition();

  const use3D = !reduced && !isMobile;

  // Subtle parallax for the text layer, opposite to the scene for depth.
  const tx = useTransform(x, [-0.5, 0.5], [14, -14]);
  const ty = useTransform(y, [-0.5, 0.5], [10, -10]);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* 3D / fallback layer */}
      <div className="absolute inset-0">
        {use3D ? (
          <Suspense fallback={<StaticOrb />}>
            <HeroExperience reduced={reduced} />
          </Suspense>
        ) : (
          <StaticOrb />
        )}
      </div>

      {/* Legibility scrim */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_50%,transparent_30%,rgba(5,5,6,0.55)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink-800 to-transparent" />

      {/* Content */}
      <motion.div
        style={reduced ? undefined : { x: tx, y: ty }}
        className="container-luxe relative z-10 flex flex-col items-center text-center"
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.4 }}
        >
          <Badge>Luxury Web Design &amp; Development</Badge>
        </motion.div>

        <h1 className="mt-7 text-fluid-xl font-semibold leading-[0.92]">
          <AnimatedText text="Let's build something" className="block text-ivory" delay={0.5} />
          <span className="mt-1 block">
            <AnimatedText text="luxurious" className="inline-block text-gold" delay={0.7} />
            <AnimatedText text=" together" className="inline-block text-ivory" delay={0.85} />
          </span>
        </h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 1 }}
          className="mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg"
        >
          {BRAND.description}
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 1.15 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="#contact" size="lg" data-cursor>
            Start your project <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            href={buildWhatsApp()}
            variant="outline"
            size="lg"
            target="_blank"
            rel="noopener"
            data-cursor
          >
            <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="mt-8 text-xs uppercase tracking-luxe text-muted"
        >
          <GoldText>Transparent pricing</GoldText> · Ongoing support · 90+ Lighthouse
        </motion.p>
      </motion.div>

      {/* Scroll cue */}
      {!reduced && (
        <motion.a
          href="#services"
          aria-label="Scroll to services"
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
        >
          <MousePointer2 className="h-4 w-4 text-gold-200" />
          <motion.span
            className="text-[10px] uppercase tracking-luxe"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            Scroll
          </motion.span>
        </motion.a>
      )}
    </section>
  );
}
