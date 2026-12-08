import '../../styles/layout.css';

export default function Divider({ accent = false, className = '', ...rest }) {
  return <hr className={`pos-divider ${accent ? 'pos-divider--accent' : ''} ${className}`} {...rest} />;
}
