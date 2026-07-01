import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from '../ui';
import { PortfolioModal } from './PortfolioModal';
import { PORTFOLIO } from '../../data/portfolio';
import { fadeUp, staggerContainer, viewport } from '../../lib/motion';

function ProjectCard({ project, onOpen }) {
  return (
    <motion.button
      type="button"
      variants={fadeUp}
      onClick={onOpen}
      data-cursor
      aria-label={`View ${project.title} case study`}
      className="group relative block h-80 w-full overflow-hidden rounded-3xl text-left"
    >
      {/* Cover */}
      <div
        className="absolute inset-0 transition-transform duration-700 ease-luxe group-hover:scale-105"
        style={{ background: project.cover }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/25 to-transparent" />
      <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10 transition-colors duration-500 group-hover:ring-gold-300/40" />

      {/* Meta */}
      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="text-xs uppercase tracking-luxe text-gold-100">{project.category}</p>
        <h3 className="mt-1.5 font-display text-2xl font-semibold text-ivory">
          {project.title}
        </h3>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 2).map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/12 bg-ink-900/40 px-2.5 py-1 text-[11px] text-ivory/70 backdrop-blur"
              >
                {t}
              </span>
            ))}
          </div>
          <span className="grid h-10 w-10 translate-y-2 place-items-center rounded-full border border-gold-300/40 bg-ink-900/50 text-gold-100 opacity-0 backdrop-blur transition-all duration-500 ease-luxe group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

export function Portfolio() {
  const [active, setActive] = useState(null);

  return (
    <section id="work" className="container-luxe scroll-mt-28 py-24 md:py-32">
      <SectionHeading
        eyebrow="Selected work"
        title="Case studies in craft"
        subtitle="A glimpse of the experiences we build — where design, motion, and performance meet."
      />

      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {PORTFOLIO.map((project) => (
          <ProjectCard key={project.id} project={project} onOpen={() => setActive(project)} />
        ))}
      </motion.div>

      <AnimatePresence>
        {active && <PortfolioModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}
