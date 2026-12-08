import '../../styles/sections.css';
import Container from '../layout/Container.jsx';
import Reveal from '../Reveal.jsx';
import { ContentGrid } from '../layout/Grid.jsx';

/**
 * Value Proposition (#hub). `values` is App.jsx's existing
 * `cat('value')` slice (Reduced Time-Loss Injuries, Data-Backed
 * Performance Peak) — unchanged content, two cards as before.
 */
export default function ValueProps({ values }) {
  return (
    <section className="pos-sect pos-sect--graphite" id="hub">
      <Container width="wide">
        <Reveal className="pos-sect-head">
          <span className="pos-kicker">03 — Value Proposition</span>
          <h2 className="pos-text-h2 pos-balance">What it changes on the ground</h2>
        </Reveal>

        <ContentGrid columns={2} className="pos-values">
          {values.map((f, i) => (
            <Reveal className="pos-value-card" key={f.key} delay={i * 120} variant="scale">
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </Reveal>
          ))}
        </ContentGrid>
      </Container>
    </section>
  );
}
