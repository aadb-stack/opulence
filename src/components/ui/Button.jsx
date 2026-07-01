import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const base =
  'group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-colors duration-300 ease-luxe focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none';

const sizes = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-7 py-3.5 text-sm md:text-base',
  lg: 'px-9 py-4 text-base',
};

const variants = {
  // Solid gold gradient with a shimmer sweep on hover
  primary:
    'text-ink-900 bg-gold-gradient shimmer-surface shadow-gold hover:shadow-gold-lg',
  // Glass outline that fills with gold tint on hover
  outline:
    'text-ivory border border-gold-400/40 bg-white/[0.02] backdrop-blur-sm hover:border-gold-300/80 hover:bg-gold-400/10',
  ghost: 'text-ivory/80 hover:text-gold-100',
};

/**
 * Polymorphic button. Renders an <a> when `href` is provided, else a <button>.
 * Wrapped in a Framer motion component for a subtle press/hover lift.
 */
export const Button = forwardRef(function Button(
  { as, href, variant = 'primary', size = 'md', className = '', children, ...props },
  ref
) {
  const Comp = motion[as || (href ? 'a' : 'button')];
  return (
    <Comp
      ref={ref}
      href={href}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {/* Shimmer overlay for the primary variant */}
      {variant === 'primary' && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(110deg,transparent_25%,rgba(255,255,255,0.55)_50%,transparent_75%)] bg-[length:200%_100%] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-hover:animate-shimmer"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </Comp>
  );
});
