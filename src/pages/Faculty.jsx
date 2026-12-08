import { faculty } from '../data.js';
import { CtaBand, PageHero, PersonCard, SectionHead } from '../components/ui.jsx';

export default function Faculty() {
  return (
    <>
      <PageHero eyebrow="Faculty & research" title="Learn from experienced mentors" text="Academics and industry professionals who teach, mentor and research." />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Our faculty" title="Meet the team" />
          <div className="people">
            {faculty.map((p) => (
              <PersonCard key={p.name} p={p} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
