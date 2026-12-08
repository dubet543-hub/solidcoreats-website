import '../../styles/layout.css';

/** Vertical flex + gap. `gap` is one of the spacing-scale steps the token system exposes. */
export function Stack({ gap = 4, as: Tag = 'div', className = '', children, ...rest }) {
  return (
    <Tag className={`pos-stack pos-stack--${gap} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

/** Horizontal flex + gap + wrap — button rows, nav links, chip rows. */
export function InlineGroup({
  gap = 3,
  justify,
  as: Tag = 'div',
  className = '',
  children,
  ...rest
}) {
  const justifyClass = justify === 'between' ? 'pos-inline--between' : justify === 'center' ? 'pos-inline--center' : '';
  return (
    <Tag className={`pos-inline pos-inline--${gap} ${justifyClass} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export default Stack;
