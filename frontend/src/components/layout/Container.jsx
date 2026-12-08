import '../../styles/layout.css';

const WIDTHS = {
  standard: 'pos-container',
  wide: 'pos-container--wide',
  narrow: 'pos-container--narrow',
  full: 'pos-container--full',
};

/**
 * Width primitive. `standard` matches the live site's existing
 * `.shell` (1180px); `wide` is the 1320px editorial width approved
 * in Module 02; `narrow` keeps legal documents at a comfortable
 * reading measure; `full` removes the cap entirely for full-bleed
 * media sections.
 */
export default function Container({ width = 'standard', as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`${WIDTHS[width] || WIDTHS.standard} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
