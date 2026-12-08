import '../../styles/components.css';

const RATIOS = {
  square: 'pos-media-frame--square',
  portrait: 'pos-media-frame--portrait',
  landscape: 'pos-media-frame--landscape',
  wide: 'pos-media-frame--wide',
  natural: 'pos-media-frame--natural',
};

/**
 * Stable-dimension container for the site's own existing media —
 * the product screenshots in public/screens/ and the promoter
 * photo. Frames an <img> (or a <video>, should one ever exist) at a
 * fixed aspect ratio with a stable box, so layout doesn't shift
 * while the image loads. Takes `src`/`alt` like a plain <img> would
 * — no new or generated imagery is introduced by this component.
 */
export default function MediaFrame({
  src,
  alt,
  ratio = 'natural',
  position = 'top',
  overlay = false,
  width,
  height,
  loading = 'lazy',
  className = '',
  ...rest
}) {
  return (
    <div className={`pos-media-frame ${RATIOS[ratio] || RATIOS.natural} pos-media-frame--${position} ${className}`}>
      <img src={src} alt={alt} width={width} height={height} loading={loading} {...rest} />
      {overlay && <span className="pos-media-frame-overlay" aria-hidden="true" />}
    </div>
  );
}
