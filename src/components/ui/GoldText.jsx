/** Inline gold gradient text. */
export function GoldText({ as: Tag = 'span', className = '', children, ...props }) {
  return (
    <Tag className={`text-gold ${className}`} {...props}>
      {children}
    </Tag>
  );
}
