import '../../styles/components.css';

const VARIANTS = {
  primary: 'pos-btn--primary',
  secondary: 'pos-btn--secondary',
  outline: 'pos-btn--outline',
  text: 'pos-btn--text',
  icon: 'pos-btn--icon',
};

/**
 * Renders a real `<button>` or, given `href`, a real `<a>` — native
 * semantics preserved either way, per the module boundary (no new
 * custom interactive widget, no change to any existing handler).
 * `loading` keeps the control's width stable by hiding the label
 * rather than replacing it, so a submit button doesn't reflow.
 */
export default function Button({
  variant = 'primary',
  href,
  loading = false,
  disabled = false,
  className = '',
  children,
  ...rest
}) {
  const classes = `pos-btn ${VARIANTS[variant] || VARIANTS.primary} ${loading ? 'pos-btn--loading' : ''} ${className}`;

  if (href && !disabled) {
    return (
      <a className={classes} href={href} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type={rest.type || 'button'} className={classes} disabled={disabled || loading} {...rest}>
      {children}
    </button>
  );
}
