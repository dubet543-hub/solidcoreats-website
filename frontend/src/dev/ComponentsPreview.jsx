import { useEffect, useState } from 'react';
import '../styles/tokens.css';
import './components-preview.css';

import Section, { SectionHeader } from '../components/layout/Section.jsx';
import Container from '../components/layout/Container.jsx';
import { ContentGrid, BentoGrid, BentoItem } from '../components/layout/Grid.jsx';
import SplitLayout from '../components/layout/SplitLayout.jsx';
import { Stack, InlineGroup } from '../components/layout/Stack.jsx';
import Surface from '../components/layout/Surface.jsx';
import Divider from '../components/layout/Divider.jsx';
import Button from '../components/ui/Button.jsx';
import { Field, Input, Select, Textarea } from '../components/ui/FormField.jsx';
import MediaFrame from '../components/media/MediaFrame.jsx';
// Reusing the existing scroll-reveal component rather than writing a
// second IntersectionObserver — its `is-in` toggle is exactly what
// the new `.pos-reveal` utility (in utilities.css) is built to key
// off, so passing className="pos-reveal" is enough to drive it from
// Module 04's own motion tokens instead of App.css's.
import Reveal from '../components/Reveal.jsx';

/**
 * Component showroom — Module 04.
 *
 * Dev-only, same guarantee as TokensPreview: reachable at
 * /_dev/components only when import.meta.env.DEV, imported via a
 * matching dynamic import in main.jsx, verified absent from
 * `dist/` after `npm run build`.
 *
 * All copy and imagery below is the real site's — see App.jsx and
 * public/screens/ — nothing invented for this showroom.
 */

function useViewport() {
  const [w, setW] = useState(typeof window !== 'undefined' ? window.innerWidth : 0);
  useEffect(() => {
    const on = () => setW(window.innerWidth);
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return w;
}

export default function ComponentsPreview() {
  const vw = useViewport();
  const [loading, setLoading] = useState(false);

  return (
    <div style={{ background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)', fontFamily: 'var(--font-body)' }}>
      <div className="cp-banner">Development preview — not part of the production build — /_dev/components</div>

      <header className="cp-head">
        <Container>
          <span className="pos-kicker">Module 04 — Component Showroom</span>
          <h1 className="pos-text-display" style={{ margin: '12px 0' }}>Shared Layout &amp; Component Architecture</h1>
          <p className="pos-text-body-lg pos-text-secondary">
            Every primitive below, live, built only from Module 03/04 tokens. Current viewport:{' '}
            <b className="cp-vw-note">{vw}px</b>
          </p>
        </Container>
      </header>

      <nav className="cp-toc">
        <a href="#containers">Containers</a>
        <a href="#sections">Sections</a>
        <a href="#grids">Grids</a>
        <a href="#bento">Bento</a>
        <a href="#split">Split</a>
        <a href="#typography">Typography</a>
        <a href="#buttons">Buttons</a>
        <a href="#surfaces">Surfaces</a>
        <a href="#media">Media</a>
        <a href="#forms">Forms</a>
        <a href="#motion">Motion</a>
      </nav>

      <main>
        <Section id="containers">
          <SectionHeader kicker="Containers" heading="Width system" lede="Standard matches the live site's existing 1180px .shell; wide is the 1320px editorial width; narrow keeps legal documents readable." />
          <Stack gap={3}>
            <div style={{ border: '1px dashed var(--color-border-hot)', background: 'var(--color-accent-wash)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
              <Container className="pos-text-technical pos-text-accent">standard — 1180px</Container>
            </div>
            <div style={{ border: '1px dashed var(--color-border-hot)', background: 'var(--color-accent-wash)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
              <Container width="wide" className="pos-text-technical pos-text-accent">wide — 1320px</Container>
            </div>
            <div style={{ border: '1px dashed var(--color-border-hot)', background: 'var(--color-accent-wash)', padding: '12px', borderRadius: 'var(--radius-sm)' }}>
              <Container width="narrow" className="pos-text-technical pos-text-accent">narrow — 72ch, for /terms and /privacy</Container>
            </div>
          </Stack>
        </Section>

        <Section id="sections" bordered>
          <SectionHeader kicker="Sections" heading="Section + SectionHeader" lede="The kicker/heading/lede pattern every existing section already uses (App.css's .sect-head), as a component." />
          <Surface variant="graphite">
            <SectionHeader
              kicker="02 — Platform Capabilities"
              heading="Performance intelligence, not guesswork"
              lede="Real copy from the live Intelligence section, rendered through SectionHeader."
            />
          </Surface>
        </Section>

        <Section id="grids" bordered>
          <SectionHeader kicker="Grids" heading="Content grid — 2 &amp; 3 up" />
          <div style={{ marginBottom: 'var(--space-6)' }}>
            <p className="cp-demo-label">3-up, collapses to 2 at 1024px, 1 at 768px</p>
            <ContentGrid columns={3}>
              {['Reduced Time-Loss Injuries', 'Data-Backed Performance Peak', 'Cross-Platform Accessibility'].map((t) => (
                <Surface key={t} variant="elevated"><h3 className="pos-text-h3">{t}</h3></Surface>
              ))}
            </ContentGrid>
          </div>
        </Section>

        <Section id="bento" bordered>
          <SectionHeader kicker="Bento" heading="Asymmetric editorial grid" lede="Scaffold for Module 07's Platform Capabilities rebuild — not live anywhere yet." />
          <BentoGrid>
            <BentoItem span="lead">
              <MediaFrame src="/screens/home-overview.jpg" alt="Athlete app home screen" ratio="natural" />
            </BentoItem>
            <BentoItem>
              <Surface variant="elevated"><h4 className="pos-text-h4">ACWR Tracking</h4></Surface>
            </BentoItem>
            <BentoItem>
              <Surface variant="elevated"><h4 className="pos-text-h4">Cross-Platform</h4></Surface>
            </BentoItem>
          </BentoGrid>
        </Section>

        <Section id="split" bordered>
          <SectionHeader kicker="Split" heading="Split layout — lead-wide / reverse" />
          <SplitLayout ratio="lead-wide">
            <Surface variant="elevated"><p className="pos-text-body">Dr. Vinay Manwatkar brings over a decade of expertise in athlete workload and wellness monitoring.</p></Surface>
            <MediaFrame src="/vinay-manwatkar.jpg" alt="Dr. Vinay Manwatkar" ratio="square" />
          </SplitLayout>
        </Section>

        <Section id="typography" bordered>
          <SectionHeader kicker="Typography" heading="Utility classes, real copy" />
          <Stack gap={6}>
            <p className="pos-text-hero">Train to the <span className="pos-text-accent">edge</span>, never over it.</p>
            <h2 className="pos-text-h2">Performance intelligence, not guesswork</h2>
            <p className="pos-text-body-lg pos-text-secondary">SOLIDCORE ATS turns daily athlete self-reporting into precise load management.</p>
            <InlineGroup gap={6}>
              <span className="pos-text-nav">Intelligence</span>
              <span className="pos-text-nav">The Hub</span>
              <span className="pos-text-nav">Plans</span>
            </InlineGroup>
            <span className="pos-text-technical pos-text-accent">02 — PLATFORM CAPABILITIES</span>
            <span className="pos-text-numeric pos-text-accent">1.55</span>
            <p className="pos-text-caption">Fog #8D9299 — the Module 04 AA-fixed muted token, used right here for this caption.</p>
          </Stack>
        </Section>

        <Section id="buttons" bordered>
          <SectionHeader kicker="Buttons" heading="Variants &amp; states" lede="Real existing CTAs — labels and destinations unchanged, only restyled." />
          <Stack gap={4}>
            <InlineGroup gap={4}>
              <Button variant="primary" href="#top">Explore Solidcore ATS™</Button>
              <Button variant="secondary">Get the App</Button>
              <Button variant="outline">Enquire about this subscription</Button>
              <Button variant="text">support@solidcoreats.com</Button>
              <Button variant="icon" aria-label="Menu">☰</Button>
            </InlineGroup>
            <InlineGroup gap={4}>
              <Button variant="primary" disabled>Disabled</Button>
              <Button variant="primary" loading={loading} onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1600); }}>
                {loading ? 'Loading…' : 'Click for loading state'}
              </Button>
            </InlineGroup>
            <p className="pos-text-caption">Tab to any button above — focus ring uses --color-focus-ring. All meet the 44px touch-target floor.</p>
          </Stack>
        </Section>

        <Section id="surfaces" bordered>
          <SectionHeader kicker="Surfaces" heading="Material library as components" />
          <ContentGrid columns={3}>
            <Surface variant="carbon"><p className="pos-text-technical">carbon</p></Surface>
            <Surface variant="graphite"><p className="pos-text-technical">graphite</p></Surface>
            <Surface variant="elevated"><p className="pos-text-technical">elevated</p></Surface>
            <Surface variant="grid"><p className="pos-text-technical">grid</p></Surface>
            <Surface variant="glass"><p className="pos-text-technical">glass — header/hero only</p></Surface>
            <Surface variant="cinematic"><p className="pos-text-technical">cinematic — hero only</p></Surface>
          </ContentGrid>
          <Divider style={{ margin: '32px 0' }} />
          <Divider accent />
        </Section>

        <Section id="media" bordered>
          <SectionHeader kicker="Media" heading="MediaFrame — real product screenshots" />
          <ContentGrid columns={3}>
            <MediaFrame src="/screens/acwr-trend.jpg" alt="ACWR trend chart" ratio="natural" />
            <MediaFrame src="/screens/sleep-detail.jpg" alt="Sleep summary" ratio="natural" />
            <MediaFrame src="/vinay-manwatkar.jpg" alt="Dr. Vinay Manwatkar" ratio="square" overlay />
          </ContentGrid>
        </Section>

        <Section id="forms" bordered>
          <SectionHeader kicker="Forms" heading="The existing lead form's controls, restyled" lede="Visual states only — no field names, validation rules or submission wiring changed." />
          <Surface variant="graphite" style={{ maxWidth: 460 }}>
            <Stack gap={4}>
              <Field label="Name *" htmlFor="cp-name"><Input id="cp-name" placeholder="Your full name" /></Field>
              <Field label="Email *" htmlFor="cp-email" message="Please enter a valid email address." messageState="error">
                <Input id="cp-email" state="error" placeholder="you@example.com" />
              </Field>
              <Field label="I am a" htmlFor="cp-role">
                <Select id="cp-role" defaultValue="Athlete">
                  <option>Athlete</option><option>Coach</option><option>Physiotherapist</option>
                </Select>
              </Field>
              <Field label="Message" htmlFor="cp-msg" message="Looks good." messageState="success">
                <Textarea id="cp-msg" state="success" rows={3} placeholder="Tell us about your squad…" />
              </Field>
              <Field label="Disabled example" htmlFor="cp-dis"><Input id="cp-dis" disabled value="Locked" /></Field>
              <Button variant="primary" type="submit">Submit Enquiry</Button>
            </Stack>
          </Surface>
        </Section>

        <Section id="motion" bordered>
          <SectionHeader kicker="Motion" heading="Utilities, driven by the existing Reveal component" lede="Scroll these into view — each uses the Module 04 pos-reveal/pos-stagger-child classes, triggered by the site's own existing scroll-observer rather than a second one." />
          <ContentGrid columns={3}>
            {['ACWR TRACKING', 'SESSION RPE', 'WELLNESS AUDITS'].map((t, i) => (
              <Reveal key={t} as="div" className="pos-reveal" delay={i * 60}>
                <Surface variant="elevated"><p className="pos-text-technical">{t}</p></Surface>
              </Reveal>
            ))}
          </ContentGrid>
          <p className="pos-text-caption" style={{ marginTop: 'var(--space-4)' }}>
            With prefers-reduced-motion: reduce on, the three tiles above render instantly at full opacity — no transition runs.
          </p>
        </Section>
      </main>

      <footer style={{ padding: '40px 0 80px' }}>
        <Container>
          <p className="pos-text-caption">Module 04 showroom · src/dev/ComponentsPreview.jsx · not part of the production route table.</p>
        </Container>
      </footer>
    </div>
  );
}
