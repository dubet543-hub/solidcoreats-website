import '../../styles/layout.css';

const RATIOS = {
  even: '',
  'lead-wide': 'pos-split--lead-wide',
  'lead-narrow': 'pos-split--lead-narrow',
};

/**
 * Two-up split — the Promoter section's photo/copy pairing and the
 * Flagship App section's art/copy pairing are both already this
 * shape in App.css (`.split`, `.promo`); this is the token-driven
 * equivalent for future use. `reverse` flips visual order without
 * touching DOM/reading order (keyboard and screen-reader order
 * follow source order, only the CSS direction changes).
 */
export default function SplitLayout({ ratio = 'even', reverse = false, className = '', children, ...rest }) {
  return (
    <div className={`pos-split ${RATIOS[ratio] || ''} ${reverse ? 'pos-split--reverse' : ''} ${className}`} {...rest}>
      {children}
    </div>
  );
}
