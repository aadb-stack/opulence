import { motion } from 'framer-motion';

/**
 * Frosted-glass surface with an optional gold spotlight that follows the
 * pointer. Set `spotlight={false}` for a static card.
 */
export function GlassCard({
  children,
  className = '',
  spotlight = true,
  as: Tag = 'div',
  ...props
}) {
  const MotionTag = motion(Tag);

  const handlePointerMove = (e) => {
    if (!spotlight) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <MotionTag
      onPointerMove={handlePointerMove}
      className={`glass group relative overflow-hidden rounded-2xl ${className}`}
      {...props}
    >
      {spotlight && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(340px circle at var(--mx) var(--my), rgba(201,162,39,0.14), transparent 70%)',
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </MotionTag>
  );
}
