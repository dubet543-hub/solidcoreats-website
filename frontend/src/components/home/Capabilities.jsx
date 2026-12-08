import '../../styles/sections.css';
import Container from '../layout/Container.jsx';
import Reveal from '../Reveal.jsx';
import { BentoGrid, BentoItem } from '../layout/Grid.jsx';

/**
 * Platform Capabilities (#intelligence) — the asymmetric bento
 * rebuild approved in Module 02/07. `featured` are the three
 * existing capabilities paired with a product screenshot (same
 * three cards the old `.feats` grid rendered, same content, same
 * `Art` components); `rest` are the remaining capabilities with no
 * screenshot, kept as a secondary list. Both slices come from
 * App.jsx's existing `cat('capability')` split — nothing here
 * invents, drops or reorders a capability.
 */
export default function Capabilities({ featured, rest, art }) {
  return (
    <section className="pos-sect pos-sect--carbon" id="intelligence">
      <Reveal className="pos-sect-head">
        <span className="pos-kicker">02 — Platform Capabilities</span>
        <h2 className="pos-text-h2 pos-balance">Performance intelligence, not guesswork</h2>
      </Reveal>

      <Container width="wide">
        <BentoGrid className="pos-capabilities-bento">
          {featured.map((f, i) => {
            const Art = art[f.key];
            const span = i === 0 ? 'lead' : 'wide';
            return (
              <BentoItem span={span} key={f.key}>
                <Reveal className={`pos-cap-card pos-cap-card--${span}`} delay={i * 90}>
                  <div className="pos-cap-media">
                    <Art />
                  </div>
                  <div className="pos-cap-body">
                    <h3>{f.title}</h3>
                    <p>{f.description}</p>
                  </div>
                </Reveal>
              </BentoItem>
            );
          })}
        </BentoGrid>

        <div className="pos-cap-minis">
          {rest.map((f, i) => (
            <Reveal className="pos-cap-mini" key={f.key} delay={i * 80}>
              <i className="pos-cap-mini-mark" />
              <div>
                <h4>{f.title}</h4>
                <p>{f.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
