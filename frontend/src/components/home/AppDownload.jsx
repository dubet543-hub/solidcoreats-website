import '../../styles/sections.css';
import Container from '../layout/Container.jsx';
import Reveal from '../Reveal.jsx';
import SplitLayout from '../layout/SplitLayout.jsx';
import Logo from '../Logo.jsx';
import { AppleBadge, PlayBadge } from '../art.jsx';
import { APP_STORE_URL, PLAY_STORE_URL } from '../../constants';

/**
 * App Download (#app) — existing "live on iOS and Android" call to
 * action. Store badges, URLs and the download action itself are
 * unchanged from App.jsx's previous inline markup; only the
 * presentation (split layout, framed mark, static accent lighting)
 * is new.
 */
export default function AppDownload() {
  return (
    <section className="pos-sect pos-sect--graphite pos-app-band" id="app">
      <Container width="wide">
        <SplitLayout ratio="lead-wide" className="pos-app-split">
          <Reveal className="pos-app-copy">
            <span className="pos-kicker">05 — Athlete App</span>
            <h2 className="pos-text-h2 pos-balance">
              Solidcore ATS™ is <em className="pos-em-accent">live on iOS and Android</em>
            </h2>
            <p>
              Athletes log sessions and wellness in seconds, and staff see it instantly. Get it
              now on the App Store and Google Play.
            </p>

            <div className="pos-app-stores">
              <a
                className="store"
                href={APP_STORE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Download Solidcore ATS on the App Store"
              >
                <AppleBadge />
              </a>
              <a
                className="store"
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Get Solidcore ATS on Google Play"
              >
                <PlayBadge />
              </a>
            </div>
          </Reveal>
          <Reveal className="pos-app-art" variant="scale" delay={140}>
            <Logo size={150} lockup />
          </Reveal>
        </SplitLayout>
      </Container>
    </section>
  );
}
