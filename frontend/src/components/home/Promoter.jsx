import '../../styles/sections.css';
import Container from '../layout/Container.jsx';
import Reveal from '../Reveal.jsx';
import SplitLayout from '../layout/SplitLayout.jsx';
import MediaFrame from '../media/MediaFrame.jsx';

/**
 * Promoter (#promoter) — editorial profile. Uses the existing
 * Vinay photograph and every existing paragraph verbatim; `team`
 * is App.jsx's existing `TEAM` array, unchanged. No credentials,
 * quotes or achievements are added beyond what already renders.
 */
export default function Promoter({ team }) {
  return (
    <section className="pos-sect pos-sect--carbon" id="promoter">
      <Container width="wide">
        <Reveal className="pos-sect-head">
          <span className="pos-kicker">06 — About the Promoter</span>
          <h2 className="pos-text-h2 pos-balance">Built by a practitioner</h2>
        </Reveal>

        <SplitLayout ratio="lead-narrow" className="pos-promoter-split">
          <Reveal variant="left">
            <div className="pos-promoter-media">
              <MediaFrame src="/vinay-manwatkar.jpg" alt="Dr. Vinay Manwatkar" ratio="square" />
            </div>
            <div className="pos-promoter-identity">
              <h3>Dr. Vinay Manwatkar (PT)</h3>
              <p className="pos-promoter-role">Founder &amp; Product Architect</p>
              <ul className="pos-promoter-facts">
                <li>
                  <b>10+</b> years in athlete workload &amp; wellness monitoring
                </li>
                <li>
                  <b>2 yrs</b> field research with fast bowlers
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal className="pos-promoter-body" variant="right" delay={100}>
            <p>
              Dr. Vinay Manwatkar brings over a decade of expertise in athlete workload and
              wellness monitoring. As a Physiotherapist, he previously served at the Vidarbha
              Cricket Association in Nagpur, designing rehabilitation and high-performance
              training protocols for junior as well as elite athletes.
            </p>
            <p>
              Driven by a firm belief in empowering athletes through education — focusing on
              self-awareness, long-term athletic development and the physical demands of elite
              sport — he founded SOLIDCORE ATS™. Two years of targeted field research with fast
              bowlers led him to conceptualize and design the core framework for the SOLIDCORE
              application.
            </p>
            <p>
              At SOLIDCORE ATS™ he spearheads vision, product innovation and operations, advancing
              the company's mission to help athletes achieve peak performance and sustainable
              wellness through intelligent monitoring and education.
            </p>
          </Reveal>
        </SplitLayout>

        <Reveal className="pos-team" delay={120}>
          {team.map((m) => (
            <article className="pos-team-member" key={m.name}>
              <span className="pos-team-avatar">{m.initials}</span>
              <div className="pos-team-body">
                <h4>{m.name}</h4>
                <p className="pos-team-role">{m.role}</p>
                <p className="pos-team-bio">{m.bio}</p>
                {m.experience && (
                  <p className="pos-team-exp">
                    <b>{m.experience.value}</b>
                    <span>{m.experience.label}</span>
                  </p>
                )}
                <ul className="pos-team-tags">
                  {m.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
