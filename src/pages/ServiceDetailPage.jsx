import { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';
import { APPOINTMENT_DATA, SERVICES, SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';
import '../styles/service-detail-page.css';

const LOCATION_ITEMS = [
  {
    id: 'sirona',
    name: "Sirona's Healing Centre, Wanowrie",
    timing: 'Mon-Sat : 10:00am – 1:00pm',
    note: 'Online Consultation On Appointment Basis.',
    phoneDisplay: '8806767666',
    phoneHref: 'tel:8806767666',
  },
  {
    id: 'ruby-hall',
    name: 'Ruby Hall Clinic, Wanowrie',
    timing: 'Mon-Sat : 4:00pm – 8:00pm',
    note: 'Online Consultation On Appointment Basis.',
    phoneDisplay: '02066494949',
    phoneHref: 'tel:02066494949',
  },
  {
    id: 'inamdar',
    name: 'Inamdar Multispeciality Hospital',
    timing: 'Mon-Sat : 10:00am – 1:00pm',
    note: 'Online Consultation On Appointment Basis.',
    phoneDisplay: '8806767666',
    phoneHref: 'tel:8806767666',
  },
];

export default function ServiceDetailPage({ service }) {
  const [openFaq, setOpenFaq] = useState(0);

  const relatedServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <div className="sdt-page-wrap">
      {/* ─── 1. DARK HERO ─── */}
      <section className="sdt-hero-section">
        <div className="sdt-orb sdt-orb-1" aria-hidden="true" />
        <div className="sdt-orb sdt-orb-2" aria-hidden="true" />

        <div className="container">
          <div className="sdt-hero-grid">
            {/* Left */}
            <div className="sdt-hero-left">
              <nav className="sdt-breadcrumb" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <span className="sep" aria-hidden="true">/</span>
                <Link to="/services/">Services</Link>
                <span className="sep" aria-hidden="true">/</span>
                <span className="current" aria-current="page">{service.title}</span>
              </nav>

              <div className="sdt-hero-badge" style={{ marginTop: '14px' }}>
                <Sparkles size={15} color="#45C9FF" aria-hidden="true" />
                <span>SPECIALIZED PSYCHIATRIC TREATMENT</span>
              </div>

              <h1 className="sdt-hero-title">{service.title}</h1>
              <p className="sdt-hero-desc">{service.intro}</p>

              <div className="sdt-hero-actions">
                <Link to={SITE_META.contactUrl} className="btn-sdt-primary">
                  <CalendarCheck size={17} aria-hidden="true" />
                  <span>Make An Appointment</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a href={SITE_META.primaryPhoneHref} className="btn-sdt-glass">
                  <Phone size={16} color="#45C9FF" aria-hidden="true" />
                  <span>{SITE_META.primaryPhoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right image */}
            <div className="sdt-hero-img-wrap">
              <img
                src={service.heroImage}
                alt={service.alt}
                className="sdt-hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ─── 2. MAIN CONTENT + SIDEBAR ─── */}
      <section className="sdt-content-section">
        <div className="container">
          <div className="sdt-layout">
            {/* Left main column */}
            <div className="sdt-main-col">

              {/* What Is */}
              <article className="sdt-card">
                <h2 className="sdt-card-title">{service.whatIsTitle}</h2>
                {service.whatIs.map((para, i) => (
                  <p key={i} className="sdt-card-text">{para}</p>
                ))}
              </article>

              {/* Lists: Symptoms / Types / Causes */}
              {service.lists.map((listBlock) => (
                <article key={listBlock.heading} className="sdt-card">
                  <h2 className="sdt-card-title">{listBlock.heading}</h2>
                  {listBlock.lead && <p className="sdt-card-text">{listBlock.lead}</p>}
                  <ul className="sdt-bullet-grid">
                    {listBlock.items.map((item) => (
                      <li key={item} className="sdt-bullet-item">
                        <CheckCircle2 size={16} color="#0759D8" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {listBlock.outro && (
                    <p className="sdt-card-text" style={{ marginTop: '14px' }}>{listBlock.outro}</p>
                  )}
                </article>
              ))}

              {/* Benefits */}
              <article className="sdt-card">
                <h2 className="sdt-card-title">Benefits of Professional Care</h2>
                <div className="sdt-subcards-grid">
                  {service.benefits.map((b) => (
                    <div key={b.title} className="sdt-subcard">
                      <h3 className="sdt-subcard-title">{b.title}</h3>
                      <p className="sdt-subcard-text">{b.desc}</p>
                    </div>
                  ))}
                </div>
              </article>

              {/* Why Choose */}
              <article className="sdt-card">
                <h2 className="sdt-card-title">Why Choose Dr. Manish Bajpayee?</h2>
                <div className="sdt-subcards-grid">
                  {service.whyChoose.map((w) => (
                    <div key={w.title} className="sdt-subcard">
                      <div className="sdt-subcard-header">
                        <ShieldCheck size={17} color="#0759D8" aria-hidden="true" />
                        <h3 className="sdt-subcard-title" style={{ marginBottom: 0 }}>{w.title}</h3>
                      </div>
                      <p className="sdt-subcard-text">{w.desc}</p>
                    </div>
                  ))}
                </div>
              </article>

              {/* Tips */}
              <article className="sdt-card">
                <h2 className="sdt-card-title">{service.tipsHeading}</h2>
                <ul className="sdt-bullet-grid">
                  {service.tips.map((tip) => (
                    <li key={tip} className="sdt-bullet-item">
                      <CheckCircle2 size={16} color="#0759D8" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
                {service.tipsOutro && (
                  <p className="sdt-card-text" style={{ marginTop: '14px' }}>{service.tipsOutro}</p>
                )}
              </article>

              {/* Conclusion */}
              <article className="sdt-card sdt-card--dark">
                <h2 className="sdt-card-title" style={{ color: '#FFFFFF' }}>Conclusion</h2>
                <p className="sdt-card-text" style={{ color: 'rgba(226, 232, 240, 0.9)' }}>
                  {service.conclusion}
                </p>
              </article>

              {/* FAQs */}
              {service.faqs && service.faqs.length > 0 && (
                <article className="sdt-card">
                  <h2 className="sdt-card-title">Frequently Asked Questions (FAQs)</h2>
                  <div className="sdt-faq-list">
                    {service.faqs.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div key={faq.q} className={`sdt-faq-item${isOpen ? ' is-open' : ''}`}>
                          <button
                            type="button"
                            className="sdt-faq-question"
                            aria-expanded={isOpen}
                            onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                          >
                            <span>{faq.q}</span>
                            <ChevronDown
                              size={18}
                              style={{
                                flexShrink: 0,
                                transform: isOpen ? 'rotate(180deg)' : 'none',
                                transition: 'transform 0.25s ease',
                              }}
                              aria-hidden="true"
                            />
                          </button>
                          {isOpen && <p className="sdt-faq-answer">{faq.a}</p>}
                        </div>
                      );
                    })}
                  </div>
                </article>
              )}
            </div>

            {/* Right sticky sidebar */}
            <aside className="sdt-sidebar">
              {/* Book Consultation card */}
              <div className="sdt-sidebar-cta-card">
                <div className="sdt-sidebar-cta-glow" aria-hidden="true" />
                <h3 className="sdt-sidebar-cta-title">Book a Consultation</h3>
                <p className="sdt-sidebar-cta-desc">
                  In-person appointments across Wanowrie &amp; Kondhwa, Pune,
                  and online consultations on appointment basis.
                </p>

                <div className="sdt-sidebar-contacts">
                  <a href={SITE_META.primaryPhoneHref} className="sdt-sidebar-contact-row">
                    <Phone size={16} color="#45C9FF" aria-hidden="true" />
                    <span>{SITE_META.primaryPhoneDisplay}</span>
                  </a>
                  <a href={APPOINTMENT_DATA.emailHref} className="sdt-sidebar-contact-row">
                    <Mail size={16} color="#45C9FF" aria-hidden="true" />
                    <span>{APPOINTMENT_DATA.email}</span>
                  </a>
                  <div className="sdt-sidebar-contact-row" style={{ alignItems: 'flex-start' }}>
                    <MapPin size={16} color="#45C9FF" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                    <span style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>{APPOINTMENT_DATA.address}</span>
                  </div>
                </div>

                <Link to={SITE_META.contactUrl} className="btn-sdt-sidebar-primary">
                  <CalendarCheck size={16} aria-hidden="true" />
                  <span>Make An Appointment</span>
                </Link>
              </div>

              {/* Related Services */}
              <div className="sdt-sidebar-related-card">
                <h3 className="sdt-sidebar-related-title">Related Services</h3>
                <ul className="sdt-sidebar-related-list">
                  {relatedServices.map((rel) => (
                    <li key={rel.id}>
                      <Link to={rel.href} className="sdt-sidebar-related-link">
                        <span>{rel.title}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ─── 3. CONSULTATION LOCATIONS ─── */}
      <section className="sdt-locations-section" aria-label="Consultation Locations">
        <div className="container">
          <div className="sdt-sec-header">
            <h2 className="sdt-sec-title">
              <MapPin size={24} color="#0759D8" aria-hidden="true" />
              Consultation Locations
            </h2>
            <p className="sdt-sec-subtitle">Available at leading centres in Pune</p>
          </div>

          <div className="sdt-locations-grid">
            {LOCATION_ITEMS.map((loc) => (
              <div key={loc.id} className="sdt-loc-card">
                <div className="sdt-loc-top">
                  <div className="sdt-loc-dot" aria-hidden="true" />
                  <h3 className="sdt-loc-name">{loc.name}</h3>
                </div>
                <div className="sdt-loc-row">
                  <Clock size={14} color="#0759D8" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{loc.timing}</span>
                </div>
                <div className="sdt-loc-row sdt-loc-note">
                  <Video size={13} color="#0759D8" style={{ flexShrink: 0 }} aria-hidden="true" />
                  <span>{loc.note}</span>
                </div>
                <a href={loc.phoneHref} className="btn-sdt-loc-phone">
                  <Phone size={14} aria-hidden="true" />
                  <span>{loc.phoneDisplay}</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── 4. FINAL BANNER ─── */}
      <section className="sdt-banner-section">
        <div className="container">
          <div className="sdt-final-banner">
            <div className="sdt-banner-glow-1" aria-hidden="true" />
            <div className="sdt-banner-glow-2" aria-hidden="true" />
            <div className="sdt-banner-content">
              <h2 className="sdt-banner-quote">"Healing Minds,<br />Transforming Lives"</h2>
              <p className="sdt-banner-desc">
                Compassionate, evidence-based and personalized psychiatric care for a healthier mind and a better quality of life.
              </p>
            </div>
            <Link to={SITE_META.contactUrl} className="btn-sdt-banner">
              <CalendarCheck size={18} color="#075BEA" aria-hidden="true" />
              <span>Make An Appointment</span>
              <ArrowRight size={15} color="#075BEA" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
