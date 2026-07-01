/**
 * Small uppercase eyebrow label with a gold dot — used above section headings.
 */
export function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-gold-400/[0.06] px-4 py-1.5 text-xs font-medium uppercase tracking-luxe text-gold-100 ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-gold-300 animate-pulse-gold" />
      {children}
    </span>
  );
}
