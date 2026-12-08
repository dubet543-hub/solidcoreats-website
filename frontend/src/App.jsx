import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo from './components/Logo';
import Header from './components/layout/Header.jsx';
import Hero from './components/home/Hero.jsx';
import Mission from './components/home/Mission.jsx';
import PlatformApp from './components/home/PlatformApp.jsx';
import Capabilities from './components/home/Capabilities.jsx';
import ValueProps from './components/home/ValueProps.jsx';
import PlansSection from './components/home/PlansSection.jsx';
import AppDownload from './components/home/AppDownload.jsx';
import Promoter from './components/home/Promoter.jsx';
import ContactIntro from './components/home/ContactIntro.jsx';
import Container from './components/layout/Container.jsx';
import Reveal from './components/Reveal';
import ContactForm from './components/ContactForm';
import { ACWRGauge, LoadSplit, WellnessRadar, ExportArt, AppleBadge, PlayBadge } from './components/art';
import { getFeatures } from './api';
import { FEATURES } from './content/features';
import {
  SUPPORT_EMAIL,
  SITE_URL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  PLAY_STORE_URL,
  APP_STORE_URL,
} from './constants';
import './styles/layout.css';
import './App.css';

const NAV = [
  ['ams', 'Solidcore ATS™'],
  ['intelligence', 'Intelligence'],
  ['hub', 'The Hub'],
  ['plans', 'Plans'],
  ['app', 'Get the App'],
  ['promoter', 'Promoter'],
  ['contact', 'Contact'],
];

/**
 * Team credits. Copy here is role-scoped only — no biographical claims are
 * invented. Replace `bio`/`tags` with details supplied by each person.
 */
const TEAM = [
  {
    name: 'Tushar Dube',
    initials: 'TD',
    role: 'Chief Technical Officer',
    bio: 'Covers both build and growth for SOLIDCORE — web and mobile app development across iOS and Android, alongside digital marketing, sales and paid advertising.',
    experience: { value: '3 years', label: 'in digital marketing, app and web development' },
    tags: [
      'Web Development',
      'App Development',
      'Digital Marketing',
      'Sales',
      'Ads Strategy',
    ],
  },
];

/* Each capability is paired with the artwork that shows it in action. */
const ART = {
  'workload-acwr': ACWRGauge,
  'skill-specific-load': LoadSplit,
  'wellness-audits': WellnessRadar,
  'data-export': ExportArt,
};

function ScrollSpine() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      setP(h.scrollTop / (h.scrollHeight - h.clientHeight || 1));
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div className="spine" style={{ transform: `scaleX(${p})` }} aria-hidden="true" />;
}

export default function App() {
  // Bundled factsheet content renders immediately; the API only overrides it
  // when one is actually reachable. A static deploy has no backend, so this
  // must never depend on the fetch succeeding.
  const [features, setFeatures] = useState(FEATURES);

  useEffect(() => {
    getFeatures()
      .then((d) => {
        if (d.features?.length) setFeatures(d.features);
      })
      .catch(() => {
        /* offline or no backend deployed — bundled content already shown */
      });
  }, []);

  const cat = (c) => features.filter((f) => f.category === c);
  const capabilities = cat('capability');
  const featured = capabilities.filter((f) => ART[f.key]);
  const rest = capabilities.filter((f) => !ART[f.key]);

  return (
    <>
      <ScrollSpine />

      <a href="#top" className="pos-skip-link">
        Skip to content
      </a>

      <Header nav={NAV} brandHref="#top" ctaHref="#contact" ctaLabel="Request Access" />

      <div className="welcome-block">
        <p className="welcome-copy shell">
          Welcome to SOLIDCORE ATS. Right now, Solidcore ATS is built specifically for cricket.
          While it works wonders for cricketers, it might not give athletes in other sports the
          full monitoring experience they need just yet. We're working hard behind the scenes to
          bring exciting upgrades for more sports soon — stay tuned. Until then, we want to make
          sure you make the best choice for your training. Thank you so much for your patience
          and support as we grow!
        </p>
      </div>

      <main id="top">
        {/* ═══════════ HERO ═══════════ */}
        <Hero />

        {/* ═══════════ MISSION ═══════════ */}
        <Mission pillars={cat('pillar')} />

        {/* ═══════════ THE APP ═══════════ */}
        <PlatformApp ecosystem={cat('ecosystem')} />

        {/* ═══════════ INTELLIGENCE ═══════════ */}
        <Capabilities featured={featured} rest={rest} art={ART} />

        {/* ═══════════ VALUE ═══════════ */}
        <ValueProps values={cat('value')} />

        {/* ═══════════ PLANS ═══════════ */}
        <PlansSection />

        {/* ═══════════ APP / STORES ═══════════ */}
        <AppDownload />

        {/* ═══════════ PROMOTER ═══════════ */}
        <Promoter team={TEAM} />

        {/* ═══════════ CONTACT ═══════════ */}
        <section className="pos-sect pos-sect--graphite" id="contact">
          <Container width="wide">
            <ContactIntro />
            <Reveal delay={90}>
              <ContactForm />
            </Reveal>
          </Container>
        </section>
      </main>

      <footer className="ftr">
        <div className="shell ftr-grid">
          <div className="ftr-brand">
            <Logo size={40} animated />
            <p>
              Elite sports science and performance — empowering athletes, coaches and sports
              institutions.
            </p>
            <div className="ftr-stores">
              <a
                className="store store--sm"
                href={APP_STORE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Download Solidcore ATS on the App Store"
              >
                <AppleBadge />
              </a>
              <a
                className="store store--sm"
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Get Solidcore ATS on Google Play"
              >
                <PlayBadge />
              </a>
            </div>
          </div>

          <div className="ftr-col">
            <h2>Explore</h2>
            {NAV.map(([id, l]) => (
              <a key={id} href={`#${id}`}>
                {l}
              </a>
            ))}
          </div>

          <div className="ftr-col">
            <h2>Legal</h2>
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </div>

          <div className="ftr-col">
            <h2>Contact</h2>
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
            <a href={`tel:${CONTACT_PHONE}`}>{CONTACT_PHONE_DISPLAY}</a>
            <a href={SITE_URL} target="_blank" rel="noreferrer">
              www.solidcoreats.com
            </a>
            <span className="ftr-muted">Nagpur, India</span>
          </div>
        </div>

        <div className="shell ftr-base">
          <span>© {new Date().getFullYear()} SOLIDCORE ATS · Athlete Training Seminary</span>
          <nav className="ftr-legal">
            <Link to="/terms">Terms &amp; Conditions</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
