import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { college, testimonials } from '../data.js';

const paths = {
  phone:
    'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1z',
  mail: 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.2 7H4v.6l8 5.3 8-5.3V7h-.2z',
  arrow: 'M13.2 5.3 19.9 12l-6.7 6.7-1.4-1.4 4.3-4.3H4v-2h12.1l-4.3-4.3z',
  check: 'M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6L20.1 8.4 18.7 7z',
  pin: 'M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7zm0 4.5A2.5 2.5 0 1 0 12 11.5 2.5 2.5 0 0 0 12 6.5z',
  cap: 'M12 3 1 9l11 6 9-4.9V17h2V9zM5 13.2v4L12 21l7-3.8v-4L12 17z',
  quote:
    'M7.2 6C4.4 7.4 3 9.8 3 13.2V18h6v-6H6c0-2 .9-3.4 2.6-4.3zm10 0C14.4 7.4 13 9.8 13 13.2V18h6v-6h-3c0-2 .9-3.4 2.6-4.3z',
  instagram:
    'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z',
  linkedin:
    'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zm7 0h3.8v1.6h.06c.53-1 1.83-2 3.77-2 4 0 4.77 2.6 4.77 6V21h-4v-5.2c0-1.25 0-2.85-1.74-2.85s-2 1.36-2 2.76V21h-4z',
  whatsapp:
    'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.13-1.47-.73-1.7-.81-.23-.08-.39-.13-.56.12-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.9c-.25-.43.25-.4.71-1.33.08-.16.04-.3-.02-.43-.06-.12-.56-1.35-.77-1.85-.2-.48-.4-.42-.56-.43h-.48a.92.92 0 0 0-.66.31 2.8 2.8 0 0 0-.87 2.07 4.8 4.8 0 0 0 1 2.56 11 11 0 0 0 4.2 3.7c1.56.68 2.17.73 2.95.62.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.17-.47-.29z',
};

export function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="icon">
      <path d={paths[name]} />
    </svg>
  );
}

export function PageHero({ eyebrow, title, text, image }) {
  return (
    <section className="page-hero" style={image ? { '--hero-img': `url("${image}")` } : undefined}>
      <div className="container">
        {eyebrow && <p className="eyebrow eyebrow-light">{eyebrow}</p>}
        <h1>{title}</h1>
        {text && <p className="lead">{text}</p>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, text, center }) {
  return (
    <div className={`section-head ${center ? 'center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="muted">{text}</p>}
    </div>
  );
}

export function Counter({ value, suffix = '', plain }) {
  const ref = useRef(null);
  const [n, setN] = useState(plain ? value : 0);
  useEffect(() => {
    if (plain) return;
    const el = ref.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setN(value); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t) => {
        const p = Math.min((t - start) / 1200, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value, plain]);
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function StatsBand({ items }) {
  return (
    <div className="stats">
      {items.map((s) => (
        <div key={s.label} className="stat">
          <strong>
            <Counter value={s.value} suffix={s.suffix} plain={s.plain} />
          </strong>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

/* Enquiry form: there is no backend, so submitting opens WhatsApp with the details filled in. */
export function EnquiryForm({ title = 'Request a callback', compact }) {
  const [sent, setSent] = useState(false);
  const onSubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const clean = (v, max) => String(v || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);
    const msg = [
      'MBA admission enquiry – CAMS website',
      `Name: ${clean(f.get('name'), 60)}`,
      `Phone: ${clean(f.get('phone'), 15)}`,
      clean(f.get('email'), 100) && `Email: ${clean(f.get('email'), 100)}`,
      clean(f.get('message'), 500) && `Message: ${clean(f.get('message'), 500)}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/${college.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    setSent(true);
  };
  return (
    <form className={`enquiry ${compact ? 'compact' : ''}`} onSubmit={onSubmit}>
      <h3>{title}</h3>
      <p className="muted small">Our admissions team will get back to you on WhatsApp.</p>
      <label>
        Full name
        <input name="name" required maxLength={60} autoComplete="name" placeholder="Your name" />
      </label>
      <label>
        Mobile number
        <input name="phone" required type="tel" autoComplete="tel" placeholder="10-digit mobile" pattern="[0-9+ ]{10,15}" />
      </label>
      <label>
        Email <span className="muted">(optional)</span>
        <input name="email" type="email" maxLength={100} autoComplete="email" placeholder="you@example.com" />
      </label>
      {!compact && (
        <label>
          Message <span className="muted">(optional)</span>
          <textarea name="message" rows="3" maxLength={500} placeholder="Your question" />
        </label>
      )}
      <button className="btn btn-primary btn-block" type="submit">
        Send enquiry <Icon name="arrow" />
      </button>
      {sent && <p className="form-note">WhatsApp opened in a new tab. Press send there to reach us.</p>}
    </form>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <p className="eyebrow eyebrow-light">Admissions {college.admissionYear}</p>
          <h2>Your MBA journey starts here.</h2>
          <p className="lead">Apply with your CAT, CMAT or KMAT score and ask about JNM Scholarships. Seats are limited.</p>
        </div>
        <div className="cta-actions">
          <button
            type="button"
            className="btn btn-gold shine"
            onClick={() => window.dispatchEvent(new Event('cams:open-admission'))}
          >
            Apply &amp; get scholarship <Icon name="arrow" />
          </button>
          <Link className="btn btn-ghost-light" to="/contact">
            Talk to admissions
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  useEffect(() => {
    const id = setInterval(() => setI((x) => (x + 1) % testimonials.length), 7000);
    return () => clearInterval(id);
  }, [i]);
  return (
    <div className="testimonial">
      <Icon name="quote" size={40} />
      <blockquote key={i}>{t.quote}</blockquote>
      <div className="t-person">
        <img src={t.photo} alt="" loading="lazy" />
        <div>
          <strong>{t.name}</strong>
          <span>CAMS alumnus · {t.company}</span>
        </div>
      </div>
      <div className="t-dots" role="tablist" aria-label="Testimonials">
        {testimonials.map((x, k) => (
          <button
            key={x.name}
            role="tab"
            aria-selected={k === i}
            aria-label={`Show testimonial from ${x.name}`}
            className={k === i ? 'on' : ''}
            onClick={() => setI(k)}
          />
        ))}
      </div>
    </div>
  );
}

export function PersonCard({ p }) {
  return (
    <article className="person">
      <div className="person-photo">
        <img src={p.photo} alt={p.name} loading="lazy" />
      </div>
      <div className="person-body">
        <h3>{p.name}</h3>
        <p className="role">{p.role}</p>
        <p className="muted small">{p.bio}</p>
      </div>
    </article>
  );
}
