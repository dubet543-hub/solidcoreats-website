import '../../styles/hero.css';
import Container from '../layout/Container.jsx';
import Button from '../ui/Button.jsx';
import Reveal, { CountUp } from '../Reveal.jsx';

const STATS = [
  ['Data-Driven', 100, '%'],
  ['Manual Input Method', 100, '%'],
];

/**
 * Purely decorative engineering/biomechanics motif — no invented
 * data, no numeric labels, nothing that reads as a real measurement.
 * aria-hidden + pointer-events:none (hero.css) so it never reaches
 * assistive tech or intercepts clicks. Ring/tick/trajectory geometry
 * only, per Module 06 §7.
 */
function HeroGeometry() {
  const ticks = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * 360;
    return (
      <line
        key={i}
        x1="240"
        y1="40"
        x2="240"
        y2="54"
        className="pos-hero-geo-tick"
        transform={`rotate(${angle} 240 240)`}
      />
    );
  });

  return (
    <svg
      className="pos-hero-geo"
      viewBox="0 0 480 480"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g className="pos-hero-geo-ticks">{ticks}</g>
      <circle cx="240" cy="240" r="200" className="pos-hero-geo-ring pos-hero-geo-ring--outer" />
      <circle cx="240" cy="240" r="130" className="pos-hero-geo-ring pos-hero-geo-ring--inner" />
      <line x1="240" y1="240" x2="240" y2="18" className="pos-hero-geo-line" style={{ '--pos-geo-delay': '0.1s' }} />
      <line x1="240" y1="240" x2="420" y2="130" className="pos-hero-geo-line" style={{ '--pos-geo-delay': '0.25s' }} />
      <line x1="240" y1="240" x2="80" y2="360" className="pos-hero-geo-line" style={{ '--pos-geo-delay': '0.4s' }} />
      <g className="pos-hero-geo-crosshair" transform="translate(420 130)">
        <line x1="-12" y1="0" x2="12" y2="0" />
        <line x1="0" y1="-12" x2="0" y2="12" />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="pos-hero">
      <div className="pos-hero-bg" aria-hidden="true">
        <span className="pos-hero-glow" />
        <span className="pos-hero-grid" />
        <span className="pos-hero-grain" />
        <HeroGeometry />
      </div>

      <Container width="wide" className="pos-hero-inner">
        <div className="pos-hero-content">
          <Reveal as="span" className="pos-hero-kicker" delay={0}>
            <i className="pos-hero-kicker-dot" /> Sports Tech · Athlete Training Seminary
          </Reveal>

          <Reveal as="h1" className="pos-hero-headline" delay={160}>
            Train to the
            <em className="pos-hero-em"> edge</em>,<br />
            never over it.
          </Reveal>

          <Reveal as="p" className="pos-hero-lede" delay={320}>
            SOLIDCORE ATS turns daily athlete self-reporting into precise load management —
            balancing fatigue, sharpening recovery and protecting long-term durability.
          </Reveal>

          <Reveal className="pos-hero-actions" delay={460}>
            <Button variant="primary" href="#ams">
              Explore Solidcore ATS™
            </Button>
            <Button variant="outline" href="#app">
              Get the App
            </Button>
          </Reveal>

          <Reveal className="pos-hero-stats" delay={580}>
            {STATS.map(([label, value, suffix]) => (
              <div className="pos-hero-stat" key={label}>
                <b>
                  <CountUp value={value} suffix={suffix} />
                </b>
                <span>{label}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </Container>

      <div className="pos-hero-ticker" aria-hidden="true">
        <div className="pos-hero-ticker-run">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i}>
              ACWR TRACKING <i>◆</i> SESSION RPE <i>◆</i> WELLNESS AUDITS <i>◆</i> INJURY RISK
              MITIGATION <i>◆</i> RECOVERY SCORES <i>◆</i> LONG-TERM ATHLETIC DEVELOPMENT{' '}
              <i>◆</i>{' '}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
