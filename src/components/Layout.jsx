import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { college, isSample } from '../data.js';
import { Icon } from './ui.jsx';
import { AdmissionPopup, MobileBar, SocialRail, openAdmission, useReveal } from './Engage.jsx';

const nav = [
  { to: '/about', label: 'About' },
  { to: '/mba', label: 'MBA Programme' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/placements', label: 'Placements' },
  { to: '/faculty', label: 'Faculty' },
  { to: '/campus-life', label: 'Campus Life' },
  { to: '/contact', label: 'Contact' },
];

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <p>
          <span className="pulse" aria-hidden="true" />
          <strong>MBA Admissions {college.admissionYear} open</strong>
          <span className="hide-sm"> · CUSAT-affiliated two-year full-time MBA</span>
        </p>
        <div className="topbar-links">
          <a href={`tel:${college.phones[1].tel}`}>
            <Icon name="phone" /> <span className="hide-sm">{college.phones[1].display}</span>
          </a>
          <a href={`mailto:${college.email}`} className="hide-sm">
            <Icon name="mail" /> {college.email}
          </a>
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="CAMS home">
          <img src={college.logo} alt="CAMS logo" />
          <span>
            <strong>CAMS</strong>
            <small>Conspi Academy of Management Studies</small>
          </span>
        </Link>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to}>
              {n.label}
            </NavLink>
          ))}
          <button type="button" className="btn btn-gold nav-cta-mobile" onClick={openAdmission}>
            Apply Now
          </button>
        </nav>
        <button type="button" className="btn btn-gold nav-cta shine" onClick={openAdmission}>
          Apply Now <Icon name="arrow" />
        </button>
        <button
          className="menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand brand-light">
            <img src={college.logo} alt="" />
            <span>
              <strong>CAMS</strong>
              <small>Conspi Academy of Management Studies</small>
            </span>
          </div>
          <p className="muted-light">
            A business school in Thiruvananthapuram offering a CUSAT-affiliated MBA since {college.established}.
            {' '}Learn, Live & Lead.
          </p>
          <div className="socials">
            <a href={college.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
              <Icon name="instagram" />
            </a>
            <a href={college.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Icon name="linkedin" />
            </a>
            <a href={`https://wa.me/${college.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp">
              <Icon name="whatsapp" />
            </a>
          </div>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            {nav.slice(0, 4).map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Campus</h4>
          <ul>
            {nav.slice(4).map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
            <li>
              <a href={college.applyUrl} target="_blank" rel="noreferrer">
                Apply Online
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h4>Reach us</h4>
          <address>
            {college.address.slice(1).map((l) => (
              <span key={l}>{l}</span>
            ))}
          </address>
          {college.phones.map((p) => (
            <a key={p.tel} className="footer-line" href={`tel:${p.tel}`}>
              {p.label}: {p.display}
            </a>
          ))}
          <a className="footer-line" href={`mailto:${college.email}`}>
            {college.email}
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Conspi Academy of Management Studies. All rights reserved.</span>
        <span>Affiliated to Cochin University of Science and Technology</span>
      </div>
    </footer>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useReveal();

  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <TopBar />
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <SocialRail />
      <MobileBar />
      <AdmissionPopup />
      {isSample && (
        <div className="sample-label" role="note">
          <strong>Sample preview</strong>
          <span>Not the official CAMS website</span>
        </div>
      )}
      <a
        className="wa-float"
        href={`https://wa.me/${college.whatsapp}?text=${encodeURIComponent('Hi, I would like to know about MBA admissions at CAMS.')}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with admissions on WhatsApp"
      >
        <Icon name="whatsapp" />
      </a>
    </>
  );
}
