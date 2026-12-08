import { useEffect, useState } from 'react';
import '../styles/tokens.css';
import './tokens-preview.css';

/**
 * Design system preview — Module 03.
 *
 * Dev-only. Reachable at /_dev/tokens, but that route is registered in
 * main.jsx only when `import.meta.env.DEV` is true, and this file (plus
 * tokens-preview.css) is loaded via a dynamic import behind that same
 * check — `npm run build` verified to emit neither into dist/ (see the
 * Module 03 report). Not linked from anywhere in the live site.
 *
 * Every copy sample below is taken verbatim from the live site — see
 * App.jsx — not invented for this preview.
 */

const PALETTE = [
  { name: 'Carbon Black', token: '--prim-carbon-black', hex: '#08090B' },
  { name: 'Graphite', token: '--prim-graphite', hex: '#1C1F24' },
  { name: 'Titanium', token: '--prim-titanium', hex: '#92979E' },
  { name: 'Ice White', token: '--prim-ice-white', hex: '#F4F5F6' },
  { name: 'SOLIDCORE Cyan', token: '--prim-cyan', hex: '#4FD6E8' },
  { name: 'Surface 2', token: '--prim-surface-2', hex: '#262A31' },
  { name: 'Line', token: '--prim-line', hex: '#26292F' },
  { name: 'Text 3', token: '--prim-text-3', hex: '#5B6066' },
  { name: 'Cyan Hover', token: '--prim-cyan-hover', hex: '#7AE4F2' },
  { name: 'Cyan Press', token: '--prim-cyan-press', hex: '#2FB6CB' },
];

const SEMANTIC = [
  { name: 'Background Primary', token: '--color-bg-primary' },
  { name: 'Background Secondary', token: '--color-bg-secondary' },
  { name: 'Background Elevated', token: '--color-bg-elevated' },
  { name: 'Background Inverted', token: '--color-bg-inverted' },
  { name: 'Text Primary', token: '--color-text-primary' },
  { name: 'Text Secondary', token: '--color-text-secondary' },
  { name: 'Text Muted', token: '--color-text-muted' },
  { name: 'Accent', token: '--color-accent' },
  { name: 'Border', token: '--color-border' },
];

const ZONES = [
  { name: 'Under', token: '--zone-under', range: '<0.8' },
  { name: 'Sweet spot', token: '--zone-sweet', range: '0.8–1.3' },
  { name: 'Caution', token: '--zone-caution', range: '1.3–1.5' },
  { name: 'Danger', token: '--zone-danger', range: '>1.5' },
];

const SPACE_STEPS = [1, 2, 3, 4, 5, 6, 8, 10, 12, 16];

function useViewport() {
  const [w, setW] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

export default function TokensPreview() {
  const vw = useViewport();

  return (
    <div className="tp">
      <div className="tp-banner">Development preview — not part of the production build — /_dev/tokens</div>

      <header className="tp-head">
        <div className="tp-shell">
          <div className="tp-kicker">Module 03 — Design System Preview</div>
          <h1>SOLIDCORE Performance OS 01</h1>
          <p>Live rendering of every token in <code style={{ fontFamily: 'var(--font-mono)' }}>src/styles/tokens.css</code> — resize the window to see the fluid type/spacing scale respond. Current viewport: <b style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-mono)' }}>{vw}px</b></p>
        </div>
      </header>

      <nav className="tp-toc">
        <div className="tp-shell tp-toc" style={{ border: 'none', padding: 0 }}>
          <a href="#colour">Colour</a>
          <a href="#type">Typography</a>
          <a href="#space">Spacing</a>
          <a href="#containers">Containers</a>
          <a href="#material">Materials</a>
          <a href="#borders">Borders &amp; shadow</a>
          <a href="#focus">Focus</a>
          <a href="#motion">Motion</a>
        </div>
      </nav>

      <main>
        <section id="colour" className="tp-section">
          <div className="tp-shell">
            <h2>Colour</h2>
            <p className="tp-section-lede">Primitive palette, then the semantic roles components should actually reference, then the four ACWR zone colours — unchanged from the live product.</p>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', marginBottom: 'var(--space-3)' }}>Primitive</h3>
            <div className="tp-grid" style={{ marginBottom: 'var(--space-8)' }}>
              {PALETTE.map((c) => (
                <div className="tp-swatch" key={c.token}>
                  <div className="tp-swatch-fill" style={{ background: `var(${c.token})` }} />
                  <div className="tp-swatch-info">
                    <div className="tp-swatch-name">{c.name}</div>
                    <code className="tp-swatch-token">{c.token}</code>
                    <span className="tp-swatch-hex">{c.hex}</span>
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', marginBottom: 'var(--space-3)' }}>Semantic</h3>
            <div className="tp-grid" style={{ marginBottom: 'var(--space-8)' }}>
              {SEMANTIC.map((c) => (
                <div className="tp-swatch" key={c.token}>
                  <div className="tp-swatch-fill" style={{ background: `var(${c.token})`, border: c.name.includes('Inverted') ? '1px solid var(--color-border)' : 'none' }} />
                  <div className="tp-swatch-info">
                    <div className="tp-swatch-name">{c.name}</div>
                    <code className="tp-swatch-token">{c.token}</code>
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '0.95rem', marginBottom: 'var(--space-3)' }}>ACWR zones (product-specific, preserved)</h3>
            <div className="tp-grid">
              {ZONES.map((z) => (
                <div className="tp-swatch" key={z.token}>
                  <div className="tp-swatch-fill" style={{ background: `var(${z.token})` }} />
                  <div className="tp-swatch-info">
                    <div className="tp-swatch-name">{z.name}</div>
                    <code className="tp-swatch-token">{z.token}</code>
                    <span className="tp-swatch-hex">ACWR {z.range}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="type" className="tp-section">
          <div className="tp-shell">
            <h2>Typography</h2>
            <p className="tp-section-lede">Every sample is real site copy. Resize the window — these are <code style={{ fontFamily: 'var(--font-mono)' }}>clamp()</code>-based and will visibly scale between their min and max.</p>

            <div className="tp-specimen">
              <div className="tp-specimen-label"><span>Hero — <code>--text-hero</code>, Space Grotesk 700</span><code>clamp(2.6rem, 2vw + 2.1rem, 4.6rem)</code></div>
              <p className="tp-hero-type">Train to the <em>edge</em>, never over it.</p>
            </div>
            <div className="tp-specimen">
              <div className="tp-specimen-label"><span>H1 — <code>--text-h1</code></span><code>clamp(2.2rem, 1.8vw + 1.8rem, 3.6rem)</code></div>
              <p className="tp-h1-type">Built by a practitioner</p>
            </div>
            <div className="tp-specimen">
              <div className="tp-specimen-label"><span>H2 — <code>--text-h2</code></span><code>clamp(1.5rem, 1vw + 1.3rem, 2.2rem)</code></div>
              <p className="tp-h2-type">Performance intelligence, not guesswork</p>
            </div>
            <div className="tp-specimen">
              <div className="tp-specimen-label"><span>H3 — <code>--text-h3</code></span><code>clamp(1.15rem, .4vw + 1.05rem, 1.4rem)</code></div>
              <p className="tp-h3-type">Daily Workload &amp; ACWR Tracking</p>
            </div>
            <div className="tp-specimen">
              <div className="tp-specimen-label"><span>Body large — <code>--text-body-lg</code></span></div>
              <p className="tp-body-lg-type">SOLIDCORE ATS turns daily athlete self-reporting into precise load management — balancing fatigue, sharpening recovery and protecting long-term durability.</p>
            </div>
            <div className="tp-specimen">
              <div className="tp-specimen-label"><span>Body — <code>--text-body</code></span></div>
              <p className="tp-body-type">Dr. Vinay Manwatkar brings over a decade of expertise in athlete workload and wellness monitoring.</p>
            </div>
            <div className="tp-specimen">
              <div className="tp-specimen-label"><span>Navigation — <code>--text-nav</code>, Inter 500</span></div>
              <div className="tp-nav-type"><span>Intelligence</span><span>The Hub</span><span>Plans</span><span>Get the App</span><span>Promoter</span></div>
            </div>
            <div className="tp-specimen">
              <div className="tp-specimen-label"><span>Technical label — <code>--text-technical</code>, IBM Plex Mono</span></div>
              <p className="tp-mono-type">02 — PLATFORM CAPABILITIES</p>
            </div>
            <div className="tp-specimen">
              <div className="tp-specimen-label"><span>Existing numerical data — <code>--text-numeric</code>, tabular</span></div>
              <div style={{ display: 'flex', gap: 'var(--space-8)', flexWrap: 'wrap' }}>
                <span className="tp-numeric-type">100%</span>
                <span className="tp-numeric-type">1.55</span>
                <span className="tp-numeric-type">₹20,000</span>
              </div>
            </div>
            <div className="tp-specimen">
              <div className="tp-specimen-label"><span>Caption — <code>--text-caption</code></span></div>
              <p className="tp-caption-type">per year · incl. GST</p>
            </div>
          </div>
        </section>

        <section id="space" className="tp-section">
          <div className="tp-shell">
            <h2>Spacing scale</h2>
            <p className="tp-section-lede">4px base unit. <code style={{ fontFamily: 'var(--font-mono)' }}>--space-1</code> through <code style={{ fontFamily: 'var(--font-mono)' }}>--space-16</code>, shown to scale.</p>
            <div className="tp-space-row">
              {SPACE_STEPS.map((s) => (
                <div key={s}>
                  <div className="tp-space-block" style={{ width: `var(--space-${s})`, height: `var(--space-${s})` }} />
                  <div className="tp-space-label">--space-{s}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="containers" className="tp-section">
          <div className="tp-shell">
            <h2>Container widths</h2>
            <p className="tp-section-lede">Resize the window to watch these clamp against the viewport.</p>
            <div className="tp-container-demo" style={{ maxWidth: 'var(--container)' }}>--container — 1180px</div>
            <div className="tp-container-demo" style={{ maxWidth: 'var(--container-wide)' }}>--container-wide — 1320px</div>
          </div>
        </section>

        <section id="material" className="tp-section">
          <div className="tp-shell">
            <h2>Material library</h2>
            <p className="tp-section-lede">CSS-only — no new image assets.</p>
            <div className="tp-material-grid">
              <div className="tp-material tp-mat-carbon">Matte carbon</div>
              <div className="tp-material tp-mat-graphite">Graphite layer</div>
              <div className="tp-material tp-mat-grid">Engineering grid</div>
              <div className="tp-material tp-mat-glass">Controlled glass</div>
              <div className="tp-material tp-mat-cine">Cinematic lighting</div>
            </div>
          </div>
        </section>

        <section id="borders" className="tp-section">
          <div className="tp-shell">
            <h2>Border, radius &amp; elevation</h2>
            <div className="tp-border-grid" style={{ marginBottom: 'var(--space-6)' }}>
              <div className="tp-radius-demo tp-r-sm">--radius-sm</div>
              <div className="tp-radius-demo tp-r-md">--radius-md</div>
              <div className="tp-radius-demo tp-r-lg">--radius-lg</div>
              <div className="tp-radius-demo tp-r-pill">--radius-pill</div>
            </div>
            <div className="tp-border-grid">
              <div className="tp-shadow-demo tp-shadow-elevated">--shadow-elevated</div>
              <div className="tp-shadow-demo tp-shadow-glow">--shadow-glow-accent</div>
            </div>
          </div>
        </section>

        <section id="focus" className="tp-section">
          <div className="tp-shell">
            <h2>Focus states</h2>
            <p className="tp-section-lede">Tab to these — the ring uses <code style={{ fontFamily: 'var(--font-mono)' }}>--color-focus-ring</code> with a carbon offset, visible on any surface.</p>
            <div className="tp-focus-row">
              <button className="tp-focus-demo">Explore Solidcore ATS™</button>
              <button className="tp-focus-demo">Get the App</button>
              <button className="tp-focus-demo">Submit Enquiry</button>
            </div>
          </div>
        </section>

        <section id="motion" className="tp-section">
          <div className="tp-shell">
            <h2>Motion</h2>
            <table className="tp-motion-table">
              <thead>
                <tr><th>Token</th><th>Value</th><th>Use</th></tr>
              </thead>
              <tbody>
                <tr><td><code>--duration-instant</code></td><td>120ms</td><td>Press/active feedback</td></tr>
                <tr><td><code>--duration-fast</code></td><td>200ms</td><td>Focus, small hover</td></tr>
                <tr><td><code>--duration-standard</code></td><td>300ms</td><td>Card/button hover lift</td></tr>
                <tr><td><code>--duration-slow</code></td><td>600ms</td><td>Section entrance reveal</td></tr>
                <tr><td><code>--duration-cinematic</code></td><td>800ms</td><td>Image mask reveal</td></tr>
                <tr><td><code>--motion-stagger-step</code></td><td>60ms</td><td>Per-item delay in a list</td></tr>
              </tbody>
            </table>
            <p className="tp-section-lede" style={{ marginBottom: 'var(--space-4)' }}>Hover the tiles. Reload to replay the stagger below.</p>
            <div className="tp-motion-demo-row" style={{ marginBottom: 'var(--space-6)' }}>
              <div className="tp-motion-tile">Hover lift<span>--duration-standard</span></div>
              <div className="tp-motion-tile">Card elevation<span>--shadow-glow-accent</span></div>
            </div>
            <div className="tp-stagger-demo">
              {['ACWR TRACKING', 'SESSION RPE', 'WELLNESS AUDITS', 'RECOVERY SCORES'].map((t, i) => (
                <span key={t} style={{ animationDelay: `${i * 60}ms` }}>{t}</span>
              ))}
            </div>
            <p className="tp-reduced-note">prefers-reduced-motion: reduce is ON in this browser — stagger/hover animation above is already suppressed.</p>
          </div>
        </section>
      </main>

      <footer className="tp-foot">
        <div className="tp-shell">Module 03 preview · src/dev/TokensPreview.jsx · not part of the production route table.</div>
      </footer>
    </div>
  );
}
