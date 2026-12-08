import '../../styles/sections.css';
import Container from '../layout/Container.jsx';
import Reveal from '../Reveal.jsx';

/**
 * Mission statement + pillars. No anchor id — sits directly below
 * the hero, before the Flagship App section. `pillars` is the
 * existing `cat('pillar')` feature slice, passed through unchanged.
 */
export default function Mission({ pillars }) {
  return (
    <section className="pos-sect pos-sect--tight pos-sect--carbon">
      <Container width="wide">
        <Reveal as="p" className="pos-mission-statement">
          We combine <mark>evidence based physical preparation</mark>, workload management and
          injury risk mitigation to help athletes achieve peak athletic output and long-term
          durability — through athlete education.
        </Reveal>

        <div className="pos-pillars">
          {pillars.map((f, i) => (
            <Reveal className="pos-pillar" key={f.key} delay={i * 110}>
              <span className="pos-pillar-idx">{String(i + 1).padStart(2, '0')}</span>
              <h2>{f.title}</h2>
              <p>{f.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
