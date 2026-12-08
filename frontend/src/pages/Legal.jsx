import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';
import Container from '../components/layout/Container.jsx';
import '../styles/layout.css';
import '../styles/utilities.css';
import '../styles/legal.css';
import { LEGAL_EFFECTIVE, LEGAL_OPERATOR } from '../legal/content';
import { SUPPORT_EMAIL } from '../constants';

/**
 * Shared shell for the Terms and Privacy pages — Module 08 editorial
 * redesign. Content (`title`/`intro`/`sections`), props and the
 * `legal/content.js` source are unchanged from the pre-Module-08
 * version; only presentation (classNames, the `Container` primitive)
 * was rebuilt onto the Performance OS 01 token system.
 */
export default function Legal({ title, intro, sections, docTitle }) {
  useEffect(() => {
    document.title = `${docTitle} · SOLIDCORE ATS`;
    window.scrollTo(0, 0);
  }, [docTitle]);

  return (
    <div className="pos-legal">
      <a href="#legal-main" className="pos-skip-link">
        Skip to content
      </a>
      <header className="pos-legal-bar">
        <Link to="/" className="pos-legal-back" aria-label="Back to home">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M15 18l-6-6 6-6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
        <span className="pos-legal-bar-title">{title}</span>
        <Link to="/" className="pos-legal-bar-logo" aria-label="SOLIDCORE ATS home">
          <Logo size={26} wordmark={false} />
        </Link>
      </header>

      <main id="legal-main" className="pos-legal-body">
        <Container width="narrow">
          <p className="pos-legal-eff pos-kicker">Effective {LEGAL_EFFECTIVE}</p>
          <h1 className="pos-text-h1 pos-balance">{title}</h1>
          {intro && <p className="pos-legal-intro">{intro}</p>}

          <ol className="pos-legal-list">
            {sections.map((s, i) => (
              <li
                key={s.title}
                className={s.highlight ? 'pos-legal-sec pos-legal-sec--flag' : 'pos-legal-sec'}
              >
                <h2>
                  <span className="pos-legal-num">{i + 1}.</span> {s.title}
                </h2>
                {s.body.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </li>
            ))}
          </ol>

          <div className="pos-legal-foot">
            <p>
              Questions? Contact <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
            </p>
            <nav className="pos-legal-links">
              <Link to="/terms">Terms &amp; Conditions</Link>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/">Back to site</Link>
            </nav>
            <p className="pos-legal-copy">
              © {new Date().getFullYear()} {LEGAL_OPERATOR}
            </p>
          </div>
        </Container>
      </main>
    </div>
  );
}
