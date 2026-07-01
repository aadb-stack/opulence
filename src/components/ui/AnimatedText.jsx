import { motion } from 'framer-motion';
import { EASE_LUXE } from '../../lib/motion';

/**
 * Reveals a string word-by-word with a staggered rise. Preserves spaces and
 * wraps naturally. Respects reduced-motion via Framer's global settings.
 */
export function AnimatedText({
  text,
  as: Tag = 'span',
  className = '',
  wordClassName = '',
  stagger = 0.08,
  delay = 0,
  once = true,
}) {
  const words = text.split(' ');
  const MotionTag = motion(Tag);

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: '-60px' }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            aria-hidden
            className={`inline-block ${wordClassName}`}
            variants={{
              hidden: { y: '110%', opacity: 0 },
              show: {
                y: '0%',
                opacity: 1,
                transition: { duration: 0.8, ease: EASE_LUXE },
              },
            }}
          >
            {word}
            {i < words.length - 1 ? ' ' : ''}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
