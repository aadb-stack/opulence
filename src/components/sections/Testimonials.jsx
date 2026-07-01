import { Star, Quote } from 'lucide-react';
import { SectionHeading } from '../ui';
import { TESTIMONIALS } from '../../data/testimonials';

function Card({ t }) {
  return (
    <figure className="glass mx-3 flex w-[340px] shrink-0 flex-col gap-4 rounded-2xl p-6 md:w-[400px]">
      <Quote className="h-7 w-7 text-gold-300/60" />
      <blockquote className="text-sm leading-relaxed text-ivory/90">
        “{t.quote}”
      </blockquote>
      <div className="mt-auto flex items-center gap-3 pt-2">
        <div className="grid h-11 w-11 place-items-center rounded-full border border-gold-400/30 bg-gold-400/[0.08] font-display text-sm font-semibold text-gold-100">
          {t.initials}
        </div>
        <div>
          <figcaption className="text-sm font-medium text-ivory">{t.name}</figcaption>
          <p className="text-xs text-muted">{t.role}</p>
        </div>
        <div className="ml-auto flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
          {Array.from({ length: t.rating }).map((_, i) => (
            <Star key={i} className="h-3.5 w-3.5 fill-gold-200 text-gold-200" />
          ))}
        </div>
      </div>
    </figure>
  );
}

/** One seamless, edge-masked marquee row. Pauses on hover. */
function Row({ items, reverse = false }) {
  const doubled = [...items, ...items];
  return (
    <div className="group relative overflow-hidden py-2">
      <div
        className={`flex w-max ${reverse ? 'animate-marquee [animation-direction:reverse]' : 'animate-marquee'} group-hover:[animation-play-state:paused]`}
      >
        {doubled.map((t, i) => (
          <Card key={`${t.id}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  const half = Math.ceil(TESTIMONIALS.length / 2);
  return (
    <section id="testimonials" className="scroll-mt-28 py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Kind words"
          title="Loved by ambitious brands"
          subtitle="We measure success by the partners who trust us — and come back for more."
        />
      </div>

      <div className="relative mt-14">
        {/* Edge fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-800 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-800 to-transparent" />

        <Row items={TESTIMONIALS.slice(0, half)} />
        <Row items={TESTIMONIALS.slice(half)} reverse />
      </div>
    </section>
  );
}
