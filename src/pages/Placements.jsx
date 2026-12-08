import { alumniCompanies } from '../data.js';
import { CtaBand, Icon, PageHero, SectionHead, StatsBand, Testimonials } from '../components/ui.jsx';

const support = [
  { title: 'Summer internship', text: 'A 6–8 week company project after the second semester.' },
  { title: 'Industry network', text: 'Many students secure internships and job offers through the institute\'s industry links.' },
  { title: 'Soft-skills training', text: 'Communication, interviews and group discussions, backed by our sister training institute JIT.' },
  { title: 'Mentorship', text: 'Faculty mentors guide each student on specialisation and career choices.' },
];

export default function Placements() {
  return (
    <>
      <PageHero eyebrow="Placements" title="From campus to career" text="Placement and internship support is built into the CAMS MBA." />
      <section className="container stats-wrap">
        <StatsBand
          items={[
            { value: 96, suffix: '%', label: 'Placement record' },
            { value: 20, label: 'Graduating batches' },
            { value: 2, label: 'Specialisations per student' },
            { value: 8, label: 'Weeks of summer internship (up to)' },
          ]}
        />
      </section>
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Career support" title="How we prepare you" />
          <div className="spec-grid four">
            {support.map((s) => (
              <article key={s.title} className="spec">
                <h3>{s.title}</h3>
                <p className="muted small">{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="container split split-center">
          <div>
            <SectionHead eyebrow="Alumni" title="Where CAMS graduates work" />
            <ul className="chips">
              {alumniCompanies.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <a className="link-arrow" href="https://camstvm.org/alumni-album/" target="_blank" rel="noreferrer">
              View the alumni album <Icon name="arrow" />
            </a>
          </div>
          <Testimonials />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
