import { Link } from 'react-router-dom';
import { college, curriculum, specializations, heroImages } from '../data.js';
import { CtaBand, Icon, PageHero, SectionHead } from '../components/ui.jsx';

export default function Programme() {
  return (
    <>
      <PageHero
        eyebrow="Programme"
        title="MBA – Master of Business Administration"
        text="A two-year, full-time, UGC-recognised postgraduate degree from Cochin University of Science and Technology (NAAC A+)."
        image={heroImages.programme}
      />
      <section className="section">
        <div className="container split">
          <div>
            <SectionHead eyebrow="At a glance" title="Built for real-world management" />
            <p>
              The programme blends case-based learning, live projects, industry interaction and mentoring. After the
              second semester every student completes a 6–8 week summer project in a company, and submits the report
              in the third semester.
            </p>
            <dl className="facts">
              <div><dt>Duration</dt><dd>2 years (4 semesters)</dd></div>
              <div><dt>Mode</dt><dd>Full-time, on campus</dd></div>
              <div><dt>Affiliation</dt><dd>CUSAT</dd></div>
              <div><dt>Summer project</dt><dd>6–8 weeks</dd></div>
            </dl>
          </div>
          <aside className="panel">
            <h3>Eligibility</h3>
            <ul className="ticks">
              <li><Icon name="check" /> Bachelor's degree from a recognised university</li>
              <li><Icon name="check" /> Minimum 50% aggregate (45% for SC/ST)</li>
              <li><Icon name="check" /> Valid CAT, CMAT or KMAT score</li>
            </ul>
            <a className="btn btn-gold btn-block" href={college.applyUrl} target="_blank" rel="noreferrer">
              Apply now <Icon name="arrow" />
            </a>
            <Link className="btn btn-outline btn-block" to="/admissions">See the admission process</Link>
          </aside>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead
            eyebrow="Dual specialisation"
            title="Choose any two"
            text="Under the CUSAT structure, students combine two of these four specialisations."
          />
          <div className="spec-grid four">
            {specializations.map((s, i) => (
              <article key={s.name} className="spec">
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.name}</h3>
                <p className="muted small">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Curriculum"
            title="Semester by semester"
            text="Every course carries 3 credits and is assessed 50% continuously and 50% in the end-semester exam."
          />
          <div className="sems">
            {curriculum.map((s) => (
              <article key={s.sem} className="sem">
                <h3>{s.sem}</h3>
                <ol>
                  {s.courses.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ol>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
