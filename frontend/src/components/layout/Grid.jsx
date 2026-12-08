import '../../styles/layout.css';

/** Standard responsive grid: auto-fit columns, or a fixed 2/3-up that collapses responsively. */
export function ContentGrid({ columns, className = '', children, ...rest }) {
  const colClass = columns === 2 ? 'pos-grid--2' : columns === 3 ? 'pos-grid--3' : '';
  return (
    <div className={`pos-grid ${colClass} ${className}`} {...rest}>
      {children}
    </div>
  );
}

/**
 * Asymmetric editorial grid — scaffold for Module 07's Platform
 * Capabilities rebuild (Module 02 Concept E). Not wired into any
 * live section yet; see BentoItem for the span variants it expects.
 */
export function BentoGrid({ className = '', children, ...rest }) {
  return (
    <div className={`pos-bento ${className}`} {...rest}>
      {children}
    </div>
  );
}

const SPANS = {
  lead: 'pos-bento-item--lead',
  wide: 'pos-bento-item--wide',
  tall: 'pos-bento-item--tall',
  default: 'pos-bento-item--1',
};

export function BentoItem({ span = 'default', className = '', children, ...rest }) {
  return (
    <div className={`${SPANS[span] || SPANS.default} ${className}`} {...rest}>
      {children}
    </div>
  );
}
