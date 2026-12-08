import '../../styles/components.css';

const RATIOS = {
  square: 'pos-media-frame--square',
  portrait: 'pos-media-frame--portrait',
  landscape: 'pos-media-frame--landscape',
  wide: 'pos-media-frame--wide',
  natural: 'pos-media-frame--natural',
  /* Fixed 1:1 "stage" — holds any source aspect ratio (tall phone
     capture or wide dashboard capture alike) at one constant box
     size with no crop, so switching between sources already framed
     here (e.g. DualInterface) never shifts surrounding layout. */
  stage: 'pos-media-frame--stage',
};

/** `/screens/sleep-detail.jpg` → `/screens/sleep-detail.webp`. Every
 * JPEG/PNG this component is ever given already has a WebP sibling
 * checked in next to it (see Module 09's report for the full list
 * and the original-vs-optimised size of each) — this isn't a
 * general-purpose guess at some other host's file layout. */
function webpSrc(src) {
  return src.replace(/\.(jpe?g|png)$/i, '.webp');
}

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
  fit = 'cover',
  overlay = false,
  width,
  height,
  loading = 'lazy',
  decoding,
  webp = true,
  className = '',
  ...rest
}) {
  return (
    <div
      className={`pos-media-frame ${RATIOS[ratio] || RATIOS.natural} pos-media-frame--${position} ${
        fit === 'contain' ? 'pos-media-frame--fit-contain' : ''
      } ${className}`}
    >
      <picture>
        {webp && <source srcSet={webpSrc(src)} type="image/webp" />}
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={decoding}
          {...rest}
        />
      </picture>
      {overlay && <span className="pos-media-frame-overlay" aria-hidden="true" />}
    </div>
  );
}
