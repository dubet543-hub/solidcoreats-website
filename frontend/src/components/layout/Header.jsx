import { useEffect, useRef, useState } from 'react';
import '../../styles/header.css';
import Button from '../ui/Button.jsx';
import Container from './Container.jsx';

/**
 * Module 05 header — same navigation data, destinations, CTA and
 * home-link behaviour as before (see App.jsx's old inline header,
 * preserved verbatim as the `nav`/`ctaHref`/`ctaLabel`/`brandHref`
 * props), rebuilt on Module 04 primitives with:
 *   - a transparent -> graphite scroll transition (not real-time
 *     style writes — one boolean class, CSS does the rest)
 *   - a full-screen mobile menu with a real focus trap, Escape
 *     dismissal, focus restoration and scroll lock
 *   - hash-based active-link marking (no scroll-spy / no polling)
 */
export default function Header({
  nav,
  brandHref = '#top',
  ctaHref = '#contact',
  ctaLabel = 'Request Access',
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState(
    typeof window !== 'undefined' ? window.location.hash : ''
  );

  const panelRef = useRef(null);
  const burgerRef = useRef(null);
  const wasScrolled = useRef(false);

  // Scroll state: one passive listener, one ref comparison, setState
  // only on the rare frame the threshold is actually crossed — never
  // on every scroll tick.
  useEffect(() => {
    const THRESHOLD = 24;
    const onScroll = () => {
      const isScrolled = window.scrollY > THRESHOLD;
      if (isScrolled !== wasScrolled.current) {
        wasScrolled.current = isScrolled;
        setScrolled(isScrolled);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active-link marking: event-driven off hashchange, not a scroll
  // listener — this is "which link was navigated to", not scroll-spy.
  useEffect(() => {
    const onHash = () => setActiveHash(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Auto-close if a resize crosses back above the mobile breakpoint
  // (e.g. rotating a tablet, or a desktop window un-maximising into
  // it) so the full-screen overlay can never get stuck open behind a
  // desktop layout.
  useEffect(() => {
    if (!menuOpen) return;
    const mq = window.matchMedia('(min-width: 861px)');
    const onChange = (e) => {
      if (e.matches) setMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [menuOpen]);

  // Scroll lock + focus trap + Escape + focus restoration, all scoped
  // to the lifetime of the overlay being open. Released on close AND
  // on unmount, so navigating away mid-open can never leave scroll
  // locked.
  useEffect(() => {
    if (!menuOpen) return;

    const { style } = document.body;
    const prevOverflow = style.overflow;
    style.overflow = 'hidden';

    const panel = panelRef.current;
    const focusables = panel
      ? panel.querySelectorAll('a[href], button:not([disabled])')
      : [];
    focusables[0]?.focus();

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        return;
      }
      if (e.key !== 'Tab' || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);

    const burgerEl = burgerRef.current;
    return () => {
      style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      burgerEl?.focus();
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`pos-header ${scrolled ? 'pos-header--scrolled' : ''}`}>
      <Container width="standard" className="pos-header-inner">
        <a href={brandHref} className="pos-header-brand" onClick={closeMenu}>
          SOLIDCORE<span className="pos-header-brand-accent">ATS</span>
          <sup className="pos-header-brand-tm">™</sup>
        </a>

        <nav className="pos-header-nav" aria-label="Primary">
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeHash === `#${id}` ? 'true' : undefined}
              className={activeHash === `#${id}` ? 'is-active' : ''}
            >
              {label}
            </a>
          ))}
        </nav>

        <Button variant="primary" href={ctaHref} className="pos-header-cta">
          {ctaLabel}
        </Button>

        <button
          ref={burgerRef}
          type="button"
          className="pos-header-burger"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="pos-mobile-nav"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </Container>

      <div
        ref={panelRef}
        id="pos-mobile-nav"
        className={`pos-mobile-menu ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!menuOpen}
      >
        <button type="button" className="pos-mobile-menu-close" aria-label="Close menu" onClick={closeMenu}>
          <span />
          <span />
        </button>
        <nav className="pos-mobile-menu-nav" aria-label="Primary">
          {nav.map(([id, label], i) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={closeMenu}
              aria-current={activeHash === `#${id}` ? 'true' : undefined}
              className={`pos-stagger-child ${menuOpen ? 'is-in' : ''} ${activeHash === `#${id}` ? 'is-active' : ''}`}
              style={{ '--pos-stagger-index': i }}
            >
              {label}
            </a>
          ))}
        </nav>
        <Button
          variant="primary"
          href={ctaHref}
          onClick={closeMenu}
          className={`pos-mobile-menu-cta pos-stagger-child ${menuOpen ? 'is-in' : ''}`}
          style={{ '--pos-stagger-index': nav.length }}
        >
          {ctaLabel}
        </Button>
      </div>
    </header>
  );
}
