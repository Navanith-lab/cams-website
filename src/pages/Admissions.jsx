import { college, admissionSteps } from '../data.js';
import { EnquiryForm, Icon, PageHero, SectionHead } from '../components/ui.jsx';

export default function Admissions() {
  return (
    <>
      <PageHero
        eyebrow={`Admissions ${college.admissionYear}`}
        title="Join the next MBA batch"
        text="Five simple steps from application to offer letter."
      />
      <section className="section">
        <div className="container split">
          <div>
            <SectionHead eyebrow="Process" title="How admission works" />
            <ol className="steps">
              {admissionSteps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-num">{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    <p className="muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <a className="btn btn-gold" href={college.applyUrl} target="_blank" rel="noreferrer">
              Start your application <Icon name="arrow" />
            </a>
          </div>
          <div className="stack">
            <aside className="panel">
              <h3>Eligibility</h3>
              <ul className="ticks">
                <li><Icon name="check" /> Bachelor's degree, minimum 50% aggregate (45% SC/ST)</li>
                <li><Icon name="check" /> Valid CAT, CMAT or KMAT score</li>
              </ul>
              <h3>Scholarships</h3>
              <p className="muted small">
                JNM Scholarships support deserving students from socially and financially backward backgrounds.
                Ask our admissions team for details.
              </p>
            </aside>
            <EnquiryForm title="Ask about fees & scholarships" />
          </div>
        </div>
      </section>
    </>
  );
}
