import '../../styles/layout.css';
import '../../styles/utilities.css';
import Container from './Container.jsx';

/**
 * A page section: vertical rhythm + optional container width in one
 * place, so a route doesn't hand-roll `padding-block` per section.
 * `contained={false}` renders full-bleed (for edge-to-edge media);
 * otherwise children are wrapped in a `Container` at `width`.
 */
export function Section({
  as: Tag = 'section',
  tight = false,
  hero = false,
  bordered = false,
  contained = true,
  width = 'standard',
  className = '',
  children,
  ...rest
}) {
  const sizeClass = hero ? 'pos-section--hero' : tight ? 'pos-section--tight' : '';
  return (
    <Tag
      className={`pos-section ${sizeClass} ${bordered ? 'pos-section--bordered' : ''} ${className}`}
      {...rest}
    >
      {contained ? <Container width={width}>{children}</Container> : children}
    </Tag>
  );
}

/**
 * The kicker + heading + lede pattern already used by every section
 * on the live site (`.sect-head` in App.css) — same structure,
 * token-driven styling, real semantic heading level left to the
 * caller via `headingLevel` (never hardcode h2 for a section that
 * needs h3, etc.).
 */
export function SectionHeader({ kicker, headingLevel = 2, heading, lede, className = '' }) {
  const HeadingTag = `h${headingLevel}`;
  return (
    <div className={`pos-section-header ${className}`}>
      {kicker && <span className="pos-kicker">{kicker}</span>}
      {heading && <HeadingTag className="pos-text-h2 pos-balance">{heading}</HeadingTag>}
      {lede && <p className="pos-lede pos-text-body-lg pos-text-secondary">{lede}</p>}
    </div>
  );
}

export default Section;
