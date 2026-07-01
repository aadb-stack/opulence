import { motion } from 'framer-motion';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { SectionHeading, Button, Magnetic } from '../ui';
import { PRICING, formatINR } from '../../data/pricing';
import { buildWhatsApp } from '../../lib/constants';
import { fadeUp, staggerContainer, viewport } from '../../lib/motion';

function PriceCard({ plan }) {
  const featured = plan.featured;
  return (
    <motion.div
      variants={fadeUp}
      className={`relative flex h-full flex-col rounded-3xl p-7 ${
        featured
          ? 'bg-[linear-gradient(160deg,rgba(201,162,39,0.14),rgba(255,255,255,0.02))] shadow-gold-lg ring-1 ring-gold-300/40'
          : 'glass'
      }`}
    >
      {featured && (
        <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-gold-gradient px-4 py-1 text-xs font-semibold text-ink-900">
          <Sparkles className="h-3.5 w-3.5" /> Most popular
        </span>
      )}

      <h3 className="font-display text-2xl font-semibold text-ivory">{plan.name}</h3>
      <p className="mt-1.5 text-sm text-muted">{plan.tagline}</p>

      <div className="mt-6 flex items-end gap-1">
        <span className="font-display text-4xl font-semibold text-gold md:text-5xl">
          {formatINR(plan.price)}
        </span>
      </div>
      <p className="mt-1 text-xs uppercase tracking-wide text-muted">
        {plan.pages} · {plan.maintenance}
      </p>

      <div className="my-6 divider-gold" />

      <ul className="flex-1 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-ivory/85">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-200" />
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-8">
        <Magnetic className="w-full">
          <Button
            href={buildWhatsApp({ budget: `${plan.name} (${formatINR(plan.price)})` })}
            target="_blank"
            rel="noopener"
            variant={featured ? 'primary' : 'outline'}
            className="w-full"
            data-cursor
          >
            Choose {plan.name} <ArrowRight className="h-4 w-4" />
          </Button>
        </Magnetic>
      </div>
    </motion.div>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="container-luxe scroll-mt-28 py-24 md:py-32">
      <SectionHeading
        eyebrow="Transparent pricing"
        title="Packages for every ambition"
        subtitle="Honest, fixed pricing — no hidden fees. Choose a starting point; we tailor the rest to you."
      />

      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4"
      >
        {PRICING.map((plan) => (
          <PriceCard key={plan.id} plan={plan} />
        ))}
      </motion.div>

      <p className="mt-8 text-center text-sm text-muted">
        Need something bespoke?{' '}
        <a href="#contact" className="text-gold-100 underline-offset-4 hover:underline">
          Let&apos;s craft a custom quote
        </a>
        .
      </p>
    </section>
  );
}
