import '../../styles/sections.css';
import Container from '../layout/Container.jsx';
import Reveal from '../Reveal.jsx';
import Plans from '../Plans.jsx';

/**
 * Plans (#plans). `Plans` itself (tabs, keyboard nav, pricing,
 * CTA) is untouched — this only restyles the surrounding section
 * header; Plans.jsx's own classes are re-skinned in sections.css
 * without changing its markup or behaviour.
 */
export default function PlansSection() {
  return (
    <section className="pos-sect pos-sect--carbon" id="plans">
      <Container width="wide">
        <Reveal className="pos-sect-head">
          <span className="pos-kicker">04 — App Subscription</span>
          <h2 className="pos-text-h2 pos-balance">Choose your subscription</h2>
          <p className="pos-lede pos-text-body-lg pos-text-secondary">
            Each plan is an annual subscription to the Solidcore ATS™ app, inclusive of GST. The
            Bio-Lab plan adds full biomechanical assessment on top of everything in the
            Optimisation plan.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <Plans />
        </Reveal>
      </Container>
    </section>
  );
}
