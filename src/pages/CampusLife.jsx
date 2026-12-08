import { campusLife, gallery, news } from '../data.js';
import { CtaBand, Icon, PageHero, SectionHead } from '../components/ui.jsx';

export default function CampusLife() {
  return (
    <>
      <PageHero eyebrow="Life @ CAMS" title="Learning beyond the classroom" text="Seminars, fests, social service, celebrations and industry visits." />
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Activities" title="What students do" />
          <div className="spec-grid three">
            {campusLife.map((c) => (
              <article key={c.title} className="spec">
                <h3>{c.title}</h3>
                <p className="muted small">{c.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-tint">
        <div className="container">
          <SectionHead eyebrow="News & events" title="Recent highlights" />
          <div className="news-grid">
            {news.map((n) => (
              <article key={n.title} className="news-card">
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
      <section className="section">
        <div className="container">
          <SectionHead eyebrow="Gallery" title="Moments on campus" />
          <div className="gallery">
            {gallery.map((g) => (
              <img key={g} src={g} alt="Students at a CAMS campus event" loading="lazy" />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
