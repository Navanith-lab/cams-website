import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { college, specializations } from '../data.js';
import { Icon } from './ui.jsx';

// Trim, drop control characters and cap length so form input can't break the WhatsApp message.
const clean = (v, max) => String(v || '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

/* ---------- Quick lead form: name + mobile (+ optional interest), sends to admissions on WhatsApp ---------- */
export function LeadForm({ title, subtitle, cta = 'Get scholarship details', dark, onDone }) {
  const [done, setDone] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = clean(f.get('name'), 60);
    const phone = String(f.get('phone') || '').replace(/\D/g, '').slice(0, 10);
    if (!name || phone.length !== 10) return;
    const msg = [
      `MBA Admission ${college.admissionYear} – scholarship enquiry`,
      `Name: ${name}`,
      `Mobile: +91 ${phone}`,
      `Interested in: ${clean(f.get('interest'), 60)}`,
    ].join('\n');
    window.open(`https://wa.me/${college.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    setDone(name.split(' ')[0] || 'there');
    onDone?.();
  };

  if (done) {
    return (
      <div className={`qform ${dark ? 'qform-dark' : ''} qform-done`}>
        <div className="done-badge">
          <Icon name="check" size={28} />
        </div>
        <h3>Thank you, {done}!</h3>
        <p className="small">
          WhatsApp has opened with your details. Press send and our admissions team will call you back about
          scholarships.
        </p>
        <a className="btn btn-gold btn-block" href={college.applyUrl} target="_blank" rel="noreferrer">
          Complete your application <Icon name="arrow" />
        </a>
      </div>
    );
  }

  return (
    <form className={`qform ${dark ? 'qform-dark' : ''}`} onSubmit={submit}>
      {title && <h3>{title}</h3>}
      {subtitle && <p className="small qform-sub">{subtitle}</p>}
      <input name="name" required maxLength={60} autoComplete="name" placeholder="Your name" aria-label="Your name" />
      <div className="phone-field">
        <span>+91</span>
        <input
          name="phone"
          required
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="Mobile number"
          aria-label="Mobile number"
          pattern="[0-9]{10}"
          maxLength={10}
          title="Enter a 10-digit mobile number"
        />
      </div>
      <select name="interest" aria-label="Specialisation you are interested in" defaultValue="Not sure yet">
        <option>Not sure yet</option>
        {specializations.map((s) => (
          <option key={s.name}>{s.name}</option>
        ))}
      </select>
      <button className="btn btn-gold btn-block btn-lg" type="submit">
        {cta} <Icon name="arrow" />
      </button>
      <p className="tiny">Takes 10 seconds · No spam · We reply on WhatsApp</p>
    </form>
  );
}

/* ---------- Admission popup: opens after a few seconds (once per visit) or from any "openAdmission()" button ---------- */
export const openAdmission = () => window.dispatchEvent(new Event('cams:open-admission'));

function seen() {
  try {
    return sessionStorage.getItem('cams-popup') === '1';
  } catch {
    return false;
  }
}
function markSeen() {
  try {
    sessionStorage.setItem('cams-popup', '1');
  } catch {
    /* storage blocked: popup may show again, which is fine */
  }
}

export function AdmissionPopup() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener('cams:open-admission', show);
    const t = seen() ? null : setTimeout(show, 4000);
    return () => {
      window.removeEventListener('cams:open-admission', show);
      if (t) clearTimeout(t);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    markSeen();
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="adm-title">
        <button ref={closeRef} className="modal-close" onClick={() => setOpen(false)} aria-label="Close">
          ×
        </button>
        <div className="modal-art" style={{ '--img': 'url("/images/cel-1.jpeg")' }}>
          <span className="modal-chip">CUSAT MBA</span>
          <div>
            <p className="modal-year">{college.admissionYear}</p>
            <p className="modal-art-title">Admissions Open</p>
            <ul>
              <li>
                <Icon name="check" /> UGC-recognised CUSAT degree
              </li>
              <li>
                <Icon name="check" /> 96% placement record
              </li>
              <li>
                <Icon name="check" /> JNM Scholarships*
              </li>
            </ul>
          </div>
        </div>
        <div className="modal-body">
          <p className="eyebrow">Limited seats · Apply early</p>
          <h2 id="adm-title">
            Apply now &amp; get a <span className="hl">scholarship</span>
          </h2>
          <p className="muted small">Leave your name and number. Our admissions team will guide you through fees and scholarships.</p>
          <LeadForm cta="Apply & check scholarship" />
          <p className="tiny muted">*JNM Scholarships are awarded to eligible students on merit and need.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Social rail: slides out from the left edge on desktop ---------- */
const socials = [
  { name: 'instagram', label: '@officially_cams', href: college.social.instagram },
  { name: 'linkedin', label: 'CAMS on LinkedIn', href: college.social.linkedin },
  { name: 'whatsapp', label: 'Chat on WhatsApp', href: `https://wa.me/${college.whatsapp}` },
  { name: 'phone', label: college.phones[1].display, href: `tel:${college.phones[1].tel}` },
  { name: 'mail', label: college.email, href: `mailto:${college.email}` },
];

export function SocialRail() {
  return (
    <aside className="social-rail" aria-label="Follow and contact CAMS">
      {socials.map((s) => (
        <a
          key={s.name}
          href={s.href}
          className={`rail-${s.name}`}
          target={s.href.startsWith('http') ? '_blank' : undefined}
          rel="noreferrer"
        >
          <Icon name={s.name} size={20} />
          <span>{s.label}</span>
        </a>
      ))}
    </aside>
  );
}

/* ---------- Mobile bottom bar ---------- */
export function MobileBar() {
  return (
    <nav className="mobile-bar" aria-label="Quick actions">
      <a href={`tel:${college.phones[1].tel}`}>
        <Icon name="phone" /> Call
      </a>
      <a href={`https://wa.me/${college.whatsapp}`} target="_blank" rel="noreferrer">
        <Icon name="whatsapp" /> WhatsApp
      </a>
      <button type="button" className="mb-apply" onClick={openAdmission}>
        Apply now
      </button>
    </nav>
  );
}

/* ---------- Ticker ---------- */
export function Ticker({ items }) {
  const row = [...items, ...items];
  return (
    <div className="ticker" aria-label={items.join(', ')}>
      <div className="ticker-track" aria-hidden="true">
        {row.map((t, i) => (
          <span key={i}>
            <i>✦</i> {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Hero slider ---------- */
const slides = [
  { img: '/images/cel-1.jpeg', kicker: 'Learn', line: 'Dress for the boardroom from day one.' },
  { img: '/images/cel-4.jpeg', kicker: 'Live', line: 'Industry visits that take you inside real companies.' },
  { img: '/images/12.jpg', kicker: 'Lead', line: 'Fests, seminars and clubs that you run yourself.' },
  { img: '/images/cel-3.jpeg', kicker: 'Belong', line: 'A close-knit campus where everyone knows your name.' },
];
const roles = ['Leader', 'Strategist', 'Entrepreneur', 'Global Manager', 'Changemaker'];

export function HeroSlider() {
  const [i, setI] = useState(0);
  const [r, setR] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearInterval(id);
  }, [paused, i]);
  useEffect(() => {
    const id = setInterval(() => setR((x) => (x + 1) % roles.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="hero2-slides" aria-hidden="true">
        {slides.map((s, k) => (
          <div key={s.img} className={`hero2-slide ${k === i ? 'on' : ''}`} style={{ backgroundImage: `url("${s.img}")` }} />
        ))}
      </div>
      <div className="hero2-shade" />
      <div className="container hero2-grid">
        <div className="hero2-copy">
          <p className="badge badge-live">
            <span className="pulse" /> Admissions {college.admissionYear} open · Scholarships available
          </p>
          <h1>
            Graduate as a
            <span className="rotator">
              <span className="sr-only">{roles.join(', ')}</span>
              <span className="rot-list" aria-hidden="true" style={{ transform: `translateY(${-r * 1.15}em)` }}>
                {roles.map((w) => (
                  <span key={w}>{w}</span>
                ))}
              </span>
            </span>
          </h1>
          <p className="hero2-sub">
            A two-year full-time <strong>CUSAT MBA</strong> in Thiruvananthapuram.{' '}
            <span key={i} className="slide-line">
              <b>{slides[i].kicker}.</b> {slides[i].line}
            </span>
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-gold btn-lg" onClick={openAdmission}>
              Apply &amp; get scholarship <Icon name="arrow" />
            </button>
            <Link className="btn btn-ghost-light btn-lg" to="/mba">
              Explore the MBA
            </Link>
          </div>
          <div className="hero2-proof">
            <div>
              <strong>96%</strong>
              <span>placement record</span>
            </div>
            <div>
              <strong>{new Date().getFullYear() - college.established}+</strong>
              <span>years of excellence</span>
            </div>
            <div>
              <strong>20</strong>
              <span>graduating batches</span>
            </div>
          </div>
          <div className="hero2-dots" role="tablist" aria-label="Hero slides">
            {slides.map((s, k) => (
              <button
                key={s.img}
                role="tab"
                aria-selected={k === i}
                aria-label={`Slide ${k + 1}: ${s.kicker}`}
                className={k === i ? 'on' : ''}
                onClick={() => setI(k)}
              >
                <span />
              </button>
            ))}
          </div>
        </div>
        <LeadForm
          dark
          title="Get admission & scholarship details"
          subtitle="Just your name and number. We'll call you back."
        />
      </div>
    </section>
  );
}

/* ---------- Scroll reveal: add class "reveal" to any element ---------- */
export function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}
