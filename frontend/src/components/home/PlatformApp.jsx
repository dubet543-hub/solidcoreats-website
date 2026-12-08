import '../../styles/sections.css';
import Container from '../layout/Container.jsx';
import Reveal from '../Reveal.jsx';
import SplitLayout from '../layout/SplitLayout.jsx';
import Logo from '../Logo.jsx';
import { DualInterface } from '../art.jsx';

/**
 * Flagship App (#ams) — existing SOLIDCORE ATS platform intro.
 * `ecosystem` is App.jsx's existing `cat('ecosystem')` slice
 * (Athlete App, Admin Dashboard, Data Integration & Export),
 * unchanged. `DualInterface` is the existing mobile/admin
 * screenshot switcher from art.jsx — same component, same tabs,
 * same images, restyled container only.
 */
export default function PlatformApp({ ecosystem }) {
  return (
    <section className="pos-sect pos-sect--graphite" id="ams">
      <Container width="wide">
        <Reveal className="pos-sect-head">
          <span className="pos-kicker">01 — Flagship App</span>
          <Logo className="pos-ams-logo" size={150} lockup />
          <p className="pos-lede pos-text-body-lg pos-text-secondary">
            SOLIDCORE ATS™: an integrated performance analytics platform, enabling athletes to
            monitor themselves using real-time data everyday.
          </p>
        </Reveal>

        <SplitLayout ratio="lead-narrow" className="pos-ams-split">
          <Reveal className="pos-ams-art" variant="left">
            <DualInterface />
          </Reveal>
          <div className="pos-ams-copy">
            {ecosystem.map((f, i) => (
              <Reveal className="pos-ams-line" key={f.key} delay={i * 100} variant="right">
                <h3>{f.title}</h3>
                <p>{f.description}</p>
              </Reveal>
            ))}
          </div>
        </SplitLayout>
      </Container>
    </section>
  );
}
