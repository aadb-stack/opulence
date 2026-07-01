import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Check } from 'lucide-react';
import { SectionHeading } from '../ui';
import { PROCESS } from '../../data/process';
import { EASE_LUXE, fadeUp, viewport } from '../../lib/motion';

function Step({ item, index }) {
  const isRight = index % 2 === 1;
  return (
    <div className="relative md:grid md:grid-cols-2 md:gap-16">
      {/* Spine dot */}
      <span className="absolute left-4 top-2 z-10 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border border-gold-400/40 bg-ink-800 text-xs font-medium text-gold-100 md:left-1/2">
        {item.step}
      </span>

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className={`ml-12 md:ml-0 ${
          isRight ? 'md:col-start-2 md:pl-4' : 'md:col-start-1 md:pr-4 md:text-right'
        }`}
      >
        <div className="glass rounded-2xl p-6">
          <h3 className="text-xl font-medium text-ivory">{item.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
          <ul
            className={`mt-4 flex flex-wrap gap-2 ${
              isRight ? '' : 'md:justify-end'
            }`}
          >
            {item.deliverables.map((d) => (
              <li
                key={d}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/20 bg-gold-400/[0.05] px-3 py-1 text-xs text-gold-100"
              >
                <Check className="h-3 w-3" /> {d}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 65%', 'end 60%'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="process" className="container-luxe scroll-mt-28 py-24 md:py-32">
      <SectionHeading
        eyebrow="How we work"
        title="A process refined for excellence"
        subtitle="Four considered phases that turn ambition into an unforgettable digital experience."
      />

      <div ref={ref} className="relative mx-auto mt-16 max-w-4xl">
        {/* Static track */}
        <div className="absolute left-4 top-0 h-full w-px bg-white/8 md:left-1/2" />
        {/* Animated fill */}
        <motion.div
          style={{ scaleY }}
          className="absolute left-4 top-0 h-full w-px origin-top bg-gold-gradient md:left-1/2"
        />

        <div className="space-y-14">
          {PROCESS.map((item, i) => (
            <Step key={item.step} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
