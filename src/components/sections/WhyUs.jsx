import { motion } from 'framer-motion';
import { SectionHeading, GlassCard, Counter } from '../ui';
import { WHY_US, STATS } from '../../data/stats';
import { fadeUp, staggerContainer, viewport } from '../../lib/motion';

function Pillar({ item }) {
  const Icon = item.icon;
  return (
    <motion.div variants={fadeUp}>
      <GlassCard className="flex h-full items-start gap-5 p-6" spotlight={false}>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/[0.06] text-gold-100">
          <Icon className="h-6 w-6" strokeWidth={1.5} />
        </div>
        <div>
          <h3 className="text-lg font-medium text-ivory">{item.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export function WhyUs() {
  return (
    <section id="why" className="container-luxe scroll-mt-28 py-24 md:py-32">
      <SectionHeading
        eyebrow="Why Opulence"
        title="The difference is in the details"
        subtitle="We treat every build as a flagship — obsessing over craft, performance, and partnership."
      />

      {/* Stats band */}
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4"
      >
        {STATS.map((stat) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            className="glass rounded-2xl p-6 text-center"
          >
            <p className="font-display text-4xl font-semibold text-gold md:text-5xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 text-xs uppercase tracking-wide text-muted">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Pillars */}
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-6 grid gap-4 md:grid-cols-2"
      >
        {WHY_US.map((item) => (
          <Pillar key={item.id} item={item} />
        ))}
      </motion.div>
    </section>
  );
}
