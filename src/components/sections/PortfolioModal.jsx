import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { Button } from '../ui';
import { EASE_LUXE } from '../../lib/motion';

/**
 * Case-study detail dialog. Closes on Escape / backdrop click, locks page
 * scroll, and moves focus to the close button for keyboard users.
 */
export function PortfolioModal({ project, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-ink-900/80 backdrop-blur-md" />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} case study`}
        initial={{ y: 40, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 20, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.5, ease: EASE_LUXE }}
        onClick={(e) => e.stopPropagation()}
        className="glass relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl"
      >
        {/* Cover */}
        <div className="relative h-52 w-full md:h-64" style={{ background: project.cover }}>
          <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-transparent" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-ink-900/60 text-ivory backdrop-blur transition-colors hover:border-gold-300/70 hover:text-gold-100"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-6">
            <p className="text-xs uppercase tracking-luxe text-gold-100">
              {project.category} · {project.year}
            </p>
            <h3 className="mt-1 font-display text-3xl font-semibold text-ivory">
              {project.title}
            </h3>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <p className="text-base leading-relaxed text-ivory/85">{project.summary}</p>

          <div className="mt-7 grid grid-cols-3 gap-4">
            {project.results.map((r) => (
              <div
                key={r.label}
                className="rounded-2xl border border-white/8 bg-white/[0.02] p-4 text-center"
              >
                <p className="font-display text-2xl font-semibold text-gold">{r.value}</p>
                <p className="mt-1 text-[11px] uppercase tracking-wide text-muted">{r.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-gold-400/20 bg-gold-400/[0.05] px-3 py-1 text-xs text-gold-100"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-8">
            <Button href="#contact" onClick={onClose} data-cursor>
              Start a project like this <ArrowUpRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
