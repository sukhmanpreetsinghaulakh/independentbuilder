import { ArrowUpRight, Zap } from 'lucide-react';

const projectUrl = 'https://feeder-energy-system.vercel.app';

export default function Projects() {
  return (
    <section className="section-pad work-section" id="work">
      <div className="container">

        <div className="section-heading">
          <div>
            <span className="eyebrow">01 — SELECTED WORK</span>
            <h2>
              Useful work.
              <br />
              <em>Real intent.</em>
            </h2>
          </div>

          <p>
            A selection of practical digital work: understanding a need,
            making something useful and improving it through real use.
          </p>
        </div>

        <div className="projects-grid">
          <article className="project-card project-olive">

            <div className="project-card-top">
              <span>01 / ENERGY &amp; WORKFLOW TOOL</span>
              <Zap size={21} strokeWidth={1.5} />
            </div>

            <div className="project-visual">
              <div className="visual-window">
                <div className="window-bar">
                  <i />
                  <i />
                  <i />
                  <span>FEEDER ENERGY SYSTEM</span>
                </div>

                <div className="visual-content">
                  <div className="visual-side">
                    <b />
                    <b />
                    <b />
                    <b />
                  </div>

                  <div className="visual-main">
                    <div className="visual-label">
                      ENERGY CALCULATION WORKFLOW
                    </div>

                    <div className="visual-lines">
                      <i />
                      <i />
                      <i />
                    </div>

                    <div className="visual-blocks">
                      <b />
                      <b />
                      <b />
                    </div>
                  </div>
                </div>
              </div>

              <span className="visual-caption">
                LIVE WEB APPLICATION
              </span>
            </div>

            <div className="project-info">
              <h3>Feeder Energy System</h3>

              <p>
                A web-based energy calculation tool created to help make
                meter-reading and consumption calculations more structured
                and straightforward for its intended users.
              </p>

              <div className="tag-row">
                <span>Next.js</span>
                <span>Supabase</span>
                <span>Vercel</span>
              </div>

              <a
                className="text-link project-live-link"
                href={projectUrl}
                target="_blank"
                rel="noreferrer"
              >
                View live project <ArrowUpRight size={16} />
              </a>
            </div>

          </article>
        </div>

        <p className="section-footnote">
          Project details are presented for demonstration. Any work
          connected with an employer or workplace should only be shared
          with the relevant permission and without confidential information.
        </p>

      </div>
    </section>
  );
}
