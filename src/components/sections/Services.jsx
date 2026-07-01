import { motion } from 'framer-motion';
import { GlassCard, SectionHeading } from '../ui';
import { SERVICES } from '../../data/services';
import { fadeUp, staggerContainer, viewport } from '../../lib/motion';

function ServiceCard({ service }) {
  const Icon = service.icon;
  return (
    <motion.div variants={fadeUp}>
      <GlassCard className="h-full p-7 transition-transform duration-500 ease-luxe hover:-translate-y-1.5">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/[0.06] text-gold-100 transition-colors duration-500 group-hover:border-gold-300/60 group-hover:text-gold-50">
          <Icon className="h-6 w-6" strokeWidth={1.5} />
        </div>

        <h3 className="mt-6 text-xl font-medium text-ivory">{service.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{service.description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {service.features.map((f) => (
            <li
              key={f}
              className="rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-xs text-ivory/70"
            >
              {f}
            </li>
          ))}
        </ul>

        {/* Bottom gold accent line reveals on hover */}
        <div className="mt-6 h-px w-0 bg-gold-gradient transition-all duration-500 ease-luxe group-hover:w-full" />
      </GlassCard>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="container-luxe scroll-mt-28 py-24 md:py-32">
      <SectionHeading
        eyebrow="What we do"
        title="Services crafted for the exceptional"
        subtitle="From first pixel to final deploy — a complete, luxury-first practice under one roof."
      />

      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {SERVICES.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </motion.div>
    </section>
  );
}
