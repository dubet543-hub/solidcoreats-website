import '../../styles/sections.css';
import Reveal from '../Reveal.jsx';
import { SUPPORT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_DISPLAY } from '../../constants';

/**
 * Contact (#contact) section header + direct-reach links only.
 * `<ContactForm />` itself is rendered separately by App.jsx,
 * completely untouched — the lead form is Module 10's scope, not
 * this one.
 */
export default function ContactIntro() {
  return (
    <>
      <Reveal className="pos-sect-head">
        <span className="pos-kicker">07 — Explore the Ecosystem</span>
        <h2 className="pos-text-h2 pos-balance">Power your training with SOLIDCORE</h2>
        <p className="pos-lede pos-text-body-lg pos-text-secondary">
          Tell us about your squad and we'll get you set up — or reach us directly.
        </p>
      </Reveal>

      <Reveal className="pos-reach" delay={60}>
        <a className="pos-reach-item" href={`mailto:${SUPPORT_EMAIL}`}>
          <span className="pos-reach-label">Email</span>
          <span className="pos-reach-value">{SUPPORT_EMAIL}</span>
        </a>
        <a className="pos-reach-item" href={`tel:${CONTACT_PHONE}`}>
          <span className="pos-reach-label">Phone · Dr. Vinay Manwatkar</span>
          <span className="pos-reach-value">{CONTACT_PHONE_DISPLAY}</span>
        </a>
      </Reveal>
    </>
  );
}
