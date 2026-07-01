import { motion } from 'framer-motion';
import { Badge } from './Badge';
import { AnimatedText } from './AnimatedText';
import { fadeUp, viewport } from '../../lib/motion';

/**
 * Standard section header: eyebrow badge + animated display title + optional
 * subheading. `align` controls text alignment.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignment =
    align === 'left' ? 'items-start text-left' : 'items-center text-center';

  return (
    <div className={`flex flex-col ${alignment} gap-5 ${className}`}>
      {eyebrow && (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
        >
          <Badge>{eyebrow}</Badge>
        </motion.div>
      )}

      <AnimatedText
        as="h2"
        text={title}
        className="text-fluid-md font-semibold leading-[1.05] text-ivory"
      />

      {subtitle && (
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className={`max-w-2xl text-base leading-relaxed text-muted md:text-lg ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
