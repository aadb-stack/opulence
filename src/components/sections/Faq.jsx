import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { SectionHeading, Button } from '../ui';
import { FAQ } from '../../data/faq';
import { EASE_LUXE, fadeUp, staggerContainer, viewport } from '../../lib/motion';

function Item({ item, isOpen, onToggle }) {
  return (
    <motion.div variants={fadeUp} className="glass overflow-hidden rounded-2xl">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${item.id}`}
          id={`faq-trigger-${item.id}`}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="text-base font-medium text-ivory md:text-lg">{item.question}</span>
          <motion.span
            animate={{ rotate: isOpen ? 45 : 0 }}
            transition={{ duration: 0.3, ease: EASE_LUXE }}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold-400/30 text-gold-100"
          >
            <Plus className="h-4 w-4" />
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-panel-${item.id}`}
            role="region"
            aria-labelledby={`faq-trigger-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE_LUXE }}
          >
            <p className="px-6 pb-6 text-sm leading-relaxed text-muted md:text-base">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Faq() {
  const [openId, setOpenId] = useState(FAQ[0]?.id ?? null);

  return (
    <section id="faq" className="container-luxe scroll-mt-28 py-24 md:py-32">
      <SectionHeading
        eyebrow="Questions"
        title="Everything you need to know"
        subtitle="Still curious? We're a message away — and always happy to talk specifics."
      />

      <motion.div
        variants={staggerContainer(0.07)}
        initial="hidden"
        whileInView="show"
        viewport={viewport}
        className="mx-auto mt-12 flex max-w-3xl flex-col gap-3"
      >
        {FAQ.map((item) => (
          <Item
            key={item.id}
            item={item}
            isOpen={openId === item.id}
            onToggle={() => setOpenId(openId === item.id ? null : item.id)}
          />
        ))}
      </motion.div>

      <div className="mt-10 flex justify-center">
        <Button href="#contact" variant="outline" data-cursor>
          Still have questions? Talk to us
        </Button>
      </div>
    </section>
  );
}
