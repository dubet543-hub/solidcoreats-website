import '../../styles/components.css';

const VARIANTS = {
  carbon: 'pos-surface--carbon',
  graphite: 'pos-surface--graphite',
  elevated: 'pos-surface--elevated',
  glass: 'pos-surface--glass',
  grid: 'pos-surface--grid',
  cinematic: 'pos-surface--cinematic',
};

/**
 * Visual surface treatment — the approved Module 02 material
 * library as a component. `glass` and `cinematic` are restricted by
 * convention to header/hero-scale uses (see Module 02 §7); nothing
 * here enforces that mechanically, it's a usage note for whoever
 * reaches for this component next.
 */
export default function Surface({
  variant = 'graphite',
  padded = true,
  as: Tag = 'div',
  className = '',
  children,
  ...rest
}) {
  return (
    <Tag
      className={`pos-surface ${VARIANTS[variant] || VARIANTS.graphite} ${padded ? 'pos-surface--padded' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
