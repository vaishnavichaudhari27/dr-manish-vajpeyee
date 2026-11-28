import { useState } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { APPOINTMENT_DATA, SERVICES, SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';
import ClinicLocations from '../components/ClinicLocations';
import TiltGlassCard from '../components/TiltGlassCard';

export default function ServiceDetailPage({ service }) {
  const [openFaq, setOpenFaq] = useState(0);

  const relatedServices = SERVICES.filter((s) => s.id !== service.id);

  return (
    <>
      {/* Dark Navy Service Hero */}
      <section className="inner-hero">
        <div className="ambient-orb" style={{ width: '420px', height: '420px', background: 'rgba(7, 89, 216, 0.35)', top: '-120px', right: '-80px' }} aria-hidden="true" />
        <div className="ambient-orb" style={{ width: '320px', height: '320px', background: 'rgba(69, 201, 255, 0.16)', bottom: '-80px', left: '-60px' }} aria-hidden="true" />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to="/services/">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{service.title}</span>
          </nav>

          <div className="service-hero-grid">
            <div>
              <div className="hero-pill-badge" style={{ marginTop: '14px' }}>
                <Sparkles size={15} color="#45C9FF" aria-hidden="true" />
                <span>SPECIALIZED PSYCHIATRIC TREATMENT</span>
              </div>
              <h1 className="inner-hero-title">{service.title}</h1>
              <p className="inner-hero-subtitle" style={{ maxWidth: '640px' }}>
                {service.intro}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
                <Link to={SITE_META.contactUrl} className="btn-sky">
                  <CalendarCheck size={17} aria-hidden="true" />
                  <span>Make An Appointment</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a href={SITE_META.primaryPhoneHref} className="btn-glass">
                  <Phone size={16} color="#45C9FF" aria-hidden="true" />
                  <span>{SITE_META.primaryPhoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="service-hero-img-wrap glass-surface-dark reflective-border">
              <img
                src={service.heroImage}
                alt={service.alt}
                className="service-hero-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="inner-section">
        <div className="container">
          <div className="service-detail-layout">
            {/* Left Main Content Column */}
            <div className="service-detail-main">
              {/* What Is Section */}
              <article className="detail-card glass-surface reflective-border reveal-up">
                <h2 className="detail-card-title">{service.whatIsTitle}</h2>
                {service.whatIs.map((para, i) => (
                  <p key={i} className="detail-card-text">
                    {para}
                  </p>
                ))}
              </article>

              {/* Lists: Symptoms / Types / Causes */}
              {service.lists.map((listBlock) => (
                <article key={listBlock.heading} className="detail-card glass-surface reflective-border reveal-up">
                  <h2 className="detail-card-title">{listBlock.heading}</h2>
                  {listBlock.lead && <p className="detail-card-text">{listBlock.lead}</p>}
                  <ul className="detail-bullet-grid">
                    {listBlock.items.map((item) => (
                      <li key={item} className="detail-bullet-item">
                        <CheckCircle2 size={16} color="#0759D8" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  {listBlock.outro && (
                    <p className="detail-card-text" style={{ marginTop: '14px' }}>
                      {listBlock.outro}
                    </p>
                  )}
                </article>
              ))}

              {/* Benefits of Professional Care */}
              <article className="detail-card glass-surface reflective-border reveal-up">
                <h2 className="detail-card-title">Benefits of Professional Care</h2>
                <div className="detail-subcards-grid">
                  {service.benefits.map((b) => (
                    <div key={b.title} className="detail-subcard">
                      <h3 className="detail-subcard-title">{b.title}</h3>
                      <p className="detail-subcard-text">{b.desc}</p>
                    </div>
                  ))}
                </div>
              </article>

              {/* Why Choose Dr. Manish Bajpayee */}
              <article className="detail-card glass-surface reflective-border reveal-up">
                <h2 className="detail-card-title">Why Choose Dr. Manish Bajpayee?</h2>
                <div className="detail-subcards-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
                  {service.whyChoose.map((w) => (
                    <div key={w.title} className="detail-subcard">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                        <ShieldCheck size={17} color="#0759D8" aria-hidden="true" />
                        <h3 className="detail-subcard-title" style={{ marginBottom: 0 }}>{w.title}</h3>
                      </div>
                      <p className="detail-subcard-text">{w.desc}</p>
                    </div>
                  ))}
                </div>
              </article>

              {/* Wellness Tips / Areas */}
              <article className="detail-card glass-surface reflective-border reveal-up">
                <h2 className="detail-card-title">{service.tipsHeading}</h2>
                <ul className="detail-bullet-grid">
                  {service.tips.map((tip) => (
                    <li key={tip} className="detail-bullet-item">
                      <CheckCircle2 size={16} color="#0759D8" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
                {service.tipsOutro && (
                  <p className="detail-card-text" style={{ marginTop: '14px' }}>
                    {service.tipsOutro}
                  </p>
                )}
              </article>

              {/* Conclusion */}
              <article className="detail-card detail-conclusion-card reveal-up">
                <h2 className="detail-card-title" style={{ color: '#FFFFFF' }}>Conclusion</h2>
                <p className="detail-card-text" style={{ color: 'rgba(234, 243, 255, 0.88)' }}>
                  {service.conclusion}
                </p>
              </article>

              {/* FAQs Accordion */}
              {service.faqs && service.faqs.length > 0 && (
                <article className="detail-card glass-surface reflective-border reveal-up">
                  <h2 className="detail-card-title">Frequently Asked Questions (FAQs)</h2>
                  <div className="faq-list">
                    {service.faqs.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div key={faq.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                          <button
                            type="button"
                            className="faq-question"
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
                          {isOpen && <p className="faq-answer">{faq.a}</p>}
                        </div>
                      );
                    })}
                  </div>
                </article>
              )}
            </div>

            {/* Right Sticky Sidebar */}
            <aside className="service-detail-sidebar">
              <TiltGlassCard dark maxTilt={4} className="sidebar-cta-card">
                <h3 className="font-serif" style={{ fontSize: '1.65rem', fontWeight: 600, color: '#FFFFFF' }}>
                  Book a Consultation
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-on-dark-muted)', marginTop: '8px', lineHeight: 1.6 }}>
                  In-person appointments across Wanowrie &amp; Kondhwa, Pune, and online consultations on appointment basis.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '18px' }}>
                  <a href={SITE_META.primaryPhoneHref} className="sidebar-contact-row">
                    <Phone size={16} color="#45C9FF" aria-hidden="true" />
                    <span>{SITE_META.primaryPhoneDisplay}</span>
                  </a>
                  <a href={APPOINTMENT_DATA.emailHref} className="sidebar-contact-row">
                    <Mail size={16} color="#45C9FF" aria-hidden="true" />
                    <span>{APPOINTMENT_DATA.email}</span>
                  </a>
                  <div className="sidebar-contact-row" style={{ alignItems: 'flex-start' }}>
                    <MapPin size={16} color="#45C9FF" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                    <span style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>{APPOINTMENT_DATA.address}</span>
                  </div>
                </div>

                <Link to={SITE_META.contactUrl} className="btn-sky" style={{ width: '100%', marginTop: '20px' }}>
                  <CalendarCheck size={16} aria-hidden="true" />
                  <span>Make An Appointment</span>
                </Link>
              </TiltGlassCard>

              <div className="detail-card glass-surface reflective-border" style={{ padding: '24px' }}>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--navy)', marginBottom: '14px' }}>
                  Related Services
                </h3>
                <ul className="sidebar-related-list">
                  {relatedServices.map((rel) => (
                    <li key={rel.id}>
                      <Link to={rel.href} className="sidebar-related-link">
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

      <ClinicLocations />
    </>
  );
}
