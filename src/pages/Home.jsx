import { Link } from 'react-router-dom';
import { college, stats, reasons, specializations, news, gallery, alumniCompanies } from '../data.js';
import { CtaBand, Icon, SectionHead, StatsBand, Testimonials } from '../components/ui.jsx';
import { HeroSlider, Ticker, openAdmission } from '../components/Engage.jsx';

const ticker = [
  `MBA Admissions ${college.admissionYear} open`,
  'Apply & avail JNM Scholarships',
  'CUSAT-affiliated · UGC-recognised',
  '96% placement record',
  'Dual specialisation',
  'Accepts CAT · CMAT · KMAT',
  `Since ${college.established}`,
];

const journey = [
  { when: 'Semester 1', title: 'Foundations', text: 'Management, economics, accounting, statistics and business communication.' },
  { when: 'Semester 2', title: 'Core functions', text: 'Finance, marketing, operations, HR, research methods and entrepreneurship.' },
  { when: 'Summer', title: 'Internship', text: 'A 6–8 week project inside a company, guided by a faculty mentor.' },
  { when: 'Semester 3', title: 'Analytics & electives', text: 'Business analytics plus four electives in your two specialisations.' },
  { when: 'Semester 4', title: 'Strategy & launch', text: 'Strategic management, final electives, viva — and your first job.' },
];

const specIcons = ['📈', '💰', '🤝', '🚢'];

export default function Home() {
  return (
    <>
      <HeroSlider />
      <Ticker items={ticker} />

      <section className="container stats-wrap stats-wrap-flat reveal">
        <StatsBand items={stats} />
      </section>

      {/* Scholarship spotlight */}
      <section className="container">
        <div className="spotlight reveal">
          <div className="spot-glow" aria-hidden="true" />
          <div>
            <p className="eyebrow eyebrow-light">Admissions {college.admissionYear}</p>
            <h2>
              Apply now. <span className="hl-gold">Get a scholarship.</span>
            </h2>
            <p>
              JNM Scholarships, set up in our founder's memory, help deserving students pay for their MBA. Tell us
              about yourself and we'll tell you what you qualify for.
            </p>
          </div>
          <div className="spot-actions">
            <button type="button" className="btn btn-gold btn-lg shine" onClick={openAdmission}>
              Check my scholarship <Icon name="arrow" />
            </button>
            <span className="small">Takes 10 seconds</span>
          </div>
        </div>
      </section>

      {/* Why CAMS – bento */}
      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Why CAMS"
            title="Five reasons students choose CAMS"
            text="A Kerala business school built on industry partnerships and teaching that prepares you for an AI-shaped world of work."
          />
          <div className="bento">
            <div className="bento-photo reveal" style={{ '--img': 'url("/images/cel-4.jpeg")' }}>
              <span>Learn · Live · Lead</span>
            </div>
            {reasons.map((r, i) => (
              <article key={r.title} className={`bento-card reveal d${i % 3}`}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{r.title}</h3>
                <p className="muted small">{r.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Programme */}
      <section className="section section-dark">
        <div className="container">
          <div className="head-row">
            <SectionHead
              eyebrow="One programme. Four career paths."
              title="MBA with dual specialisation"
              text="Two years, four semesters, a summer internship — and any two of these four specialisations."
            />
            <Link className="btn btn-ghost-light" to="/mba">
              Full programme details <Icon name="arrow" />
            </Link>
          </div>
          <div className="spec-cards">
            {specializations.map((s, i) => (
              <article key={s.name} className={`spec-card reveal d${i % 4}`}>
                <span className="spec-emoji" aria-hidden="true">
                  {specIcons[i]}
                </span>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
                <button type="button" className="spec-link" onClick={openAdmission}>
                  Enquire <Icon name="arrow" size={16} />
                </button>
              </article>
            ))}
          </div>
          <dl className="facts facts-dark reveal">
            <div><dt>Duration</dt><dd>2 years, full-time</dd></div>
            <div><dt>University</dt><dd>CUSAT (NAAC A+)</dd></div>
            <div><dt>Eligibility</dt><dd>Degree, 50% (45% SC/ST)</dd></div>
            <div><dt>Entrance</dt><dd>CAT / CMAT / KMAT</dd></div>
          </dl>
        </div>
      </section>

      {/* Journey */}
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Your journey" title="Two years that change your career" center />
          <ol className="journey">
            {journey.map((j, i) => (
              <li key={j.title} className={`reveal d${i % 5}`}>
                <span className="j-dot">{i + 1}</span>
                <p className="j-when">{j.when}</p>
                <h3>{j.title}</h3>
                <p className="muted small">{j.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Alumni */}
      <section className="section section-tint">
        <div className="container split split-center">
          <div className="reveal">
            <SectionHead eyebrow="Alumni voices" title="Where our graduates go" />
            <p className="muted">CAMS alumni work in India and the Gulf across logistics, construction, automobiles and retail.</p>
            <ul className="chips">
              {alumniCompanies.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
            <Link className="link-arrow" to="/placements">
              See placements <Icon name="arrow" />
            </Link>
          </div>
          <div className="reveal d1">
            <Testimonials />
          </div>
        </div>
      </section>

      {/* Social wall */}
      <section className="section social-wall">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="Follow us" title="Life at CAMS, live on social" />
            <div className="social-btns">
              <a className="sbtn sbtn-ig" href={college.social.instagram} target="_blank" rel="noreferrer">
                <Icon name="instagram" /> @officially_cams
              </a>
              <a className="sbtn sbtn-li" href={college.social.linkedin} target="_blank" rel="noreferrer">
                <Icon name="linkedin" /> LinkedIn
              </a>
              <a className="sbtn sbtn-wa" href={`https://wa.me/${college.whatsapp}`} target="_blank" rel="noreferrer">
                <Icon name="whatsapp" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="photo-marquee" aria-hidden="true">
          <div className="pm-track">
            {[...gallery, ...gallery].map((g, k) => (
              <a key={k} href={college.social.instagram} target="_blank" rel="noreferrer" tabIndex={-1}>
                <img src={g} alt="" loading="lazy" />
                <span>
                  <Icon name="instagram" size={22} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* News */}
      <section className="section section-tint">
        <div className="container">
          <div className="head-row">
            <SectionHead eyebrow="News & events" title="What's happening at CAMS" />
            <Link className="link-arrow" to="/campus-life">
              All of campus life <Icon name="arrow" />
            </Link>
          </div>
          <div className="news-grid">
            {news.slice(0, 3).map((n, i) => (
              <article key={n.title} className={`news-card reveal d${i}`}>
                <div className="news-img">
                  <img src={n.image} alt="" loading="lazy" />
                  <span className="tag">{n.tag}</span>
                </div>
                <div className="news-body">
                  <time>{n.date}</time>
                  <h3>{n.title}</h3>
                  {n.link && (
                    <a className="link-arrow" href={n.link} target="_blank" rel="noreferrer">
                      {n.linkLabel} <Icon name="arrow" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
