import { college } from '../data.js';
import { EnquiryForm, Icon, PageHero } from '../components/ui.jsx';

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Visit or talk to us" text="Our admissions team is happy to answer your questions." />
      <section className="section">
        <div className="container split">
          <div className="stack">
            <article className="contact-card">
              <Icon name="pin" size={22} />
              <div>
                <h3>Campus address</h3>
                <address>
                  {college.address.map((l) => (
                    <span key={l}>{l}</span>
                  ))}
                </address>
              </div>
            </article>
            <article className="contact-card">
              <Icon name="phone" size={22} />
              <div>
                <h3>Phone</h3>
                {college.phones.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`}>
                    {p.label}: {p.display}
                  </a>
                ))}
                <a href={`https://wa.me/${college.whatsapp}`} target="_blank" rel="noreferrer">
                  WhatsApp: +91 94976 06684
                </a>
              </div>
            </article>
            <article className="contact-card">
              <Icon name="mail" size={22} />
              <div>
                <h3>Email</h3>
                <a href={`mailto:${college.email}`}>{college.email}</a>
              </div>
            </article>
            <iframe
              className="map"
              title="CAMS location map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${encodeURIComponent(college.mapQuery)}&output=embed`}
            />
          </div>
          <EnquiryForm title="Send us a message" />
        </div>
      </section>
    </>
  );
}
