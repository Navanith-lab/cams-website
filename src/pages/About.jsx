import { college, leaders, mission, vision, heroImages, yearsOfExcellence } from '../data.js';
import { CtaBand, PageHero, PersonCard, SectionHead } from '../components/ui.jsx';

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About CAMS"
        title={`${yearsOfExcellence} years of shaping managers`}
        text={`Established in ${college.established}, CAMS offers an MBA recognised by Cochin University of Science and Technology.`}
        image={heroImages.about}
      />
      <section className="section">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Who we are" title="Where education meets innovation" />
            <p>
              Conspi Academy of Management Studies is a business school in Thiruvananthapuram, Kerala. Since{' '}
              {college.established} we have prepared students for management careers through a CUSAT MBA, strong
              industry partnerships and practical teaching.
            </p>
            <p>
              Our focus is on skilling and reskilling students for a world shaped by AI. AI is not reducing job
              opportunities; it is transforming them, and our graduates are ready for that change. CAMS is a place
              where today's learners become tomorrow's leaders.
            </p>
          </div>
          <div className="vm">
            <article className="vm-card">
              <h3>Vision</h3>
              <p>{vision}</p>
            </article>
            <article className="vm-card vm-gold">
              <h3>Mission</h3>
              <p>{mission}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <SectionHead eyebrow="Leadership" title="The people behind CAMS" />
          <div className="leaders">
            {leaders.map((p) => (
              <PersonCard key={p.name} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Our family of institutions"
            title="Part of the Jayachandran Nair Memorial group"
          />
          <div className="spec-grid three">
            <article className="spec">
              <h3>CAMS</h3>
              <p className="muted small">Full-time MBA affiliated to CUSAT.</p>
            </article>
            <article className="spec">
              <h3>JIM</h3>
              <p className="muted small">Jayachandran Nair Memorial Institute of Management – distance MBA and BBA.</p>
            </article>
            <article className="spec">
              <h3>JIT</h3>
              <p className="muted small">Jayachandran Nair Memorial Institute of Training – soft-skills training.</p>
            </article>
          </div>
          <p className="muted small top-gap">
            JNM Scholarships, instituted in the founder's memory, support socially and financially backward students.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
