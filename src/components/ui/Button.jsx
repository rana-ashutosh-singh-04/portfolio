/**
 * Reusable pill button primitive supporting orange, ghost, and outline variants.
 * Renders as an <a> tag when `href` is provided, otherwise a native <button>.
 *
 * @param {object} props
 * @param {'orange' | 'ghost' | 'outline'} [props.variant='orange']
 * @param {'xs' | 'sm' | 'md'} [props.size='md']
 * @param {string} [props.href]
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
const VARIANT_CLASSES = {
  orange: 'bg-accent text-bg font-semibold hover:bg-[#FF7E47]',
  ghost: 'bg-surface border border-border-strong text-ink hover:border-accent',
  outline: 'bg-transparent border border-border-strong text-ink-muted hover:border-ink hover:text-ink'
};

const SIZE_CLASSES = {
  xs: 'px-2.5 py-1 text-xs',
  sm: 'px-3.5 py-2 text-xs',
  md: 'px-5 py-3 text-sm'
};

export default function Button({
  variant = 'orange',
  size = 'md',
  href,
  className = '',
  children,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full transition-transform duration-200 ease-editorial hover:-translate-y-0.5 cursor-pointer';
  const classes = `${base} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
