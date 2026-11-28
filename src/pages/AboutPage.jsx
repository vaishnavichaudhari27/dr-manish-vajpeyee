import {
  ArrowRight,
  Award,
  Brain,
  CalendarCheck,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { DOCTOR_PROFILE, SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';
import ClinicLocations from '../components/ClinicLocations';
import TiltGlassCard from '../components/TiltGlassCard';

const CREDENTIAL_CARDS = [
  {
    icon: Award,
    title: 'Nearly 33 Years Experience',
    desc: 'Decades of dedicated clinical practice in diagnosing and treating complex psychiatric and geriatric mental health conditions.',
  },
  {
    icon: ShieldCheck,
    title: 'Ex-Army Psychiatrist',
    desc: 'Distinguished service as an Army Psychiatrist, bringing discipline, empathy, and structured clinical expertise.',
  },
  {
    icon: GraduationCap,
    title: 'Former Prof. & HOD (MIMER)',
    desc: 'Served as Professor and Head of Department, as well as Professor at the Maharashtra Institute of Medical Education and Research.',
  },
  {
    icon: HeartHandshake,
    title: 'Result-Oriented Approach',
    desc: 'Focused on personalized, confidential, and compassionate care tailored to each patient’s mental wellness goals.',
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Inner Page Hero */}
      <section className="inner-hero">
        <div className="ambient-orb" style={{ width: '420px', height: '420px', background: 'rgba(7, 89, 216, 0.35)', top: '-120px', right: '-80px' }} aria-hidden="true" />
        <div className="ambient-orb" style={{ width: '320px', height: '320px', background: 'rgba(69, 201, 255, 0.16)', bottom: '-80px', left: '-60px' }} aria-hidden="true" />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">About Us</span>
          </nav>

          <div className="hero-pill-badge" style={{ marginTop: '14px' }}>
            <Stethoscope size={15} color="#45C9FF" aria-hidden="true" />
            <span>CONSULTANT PSYCHIATRIST</span>
          </div>

          <h1 className="inner-hero-title">About {DOCTOR_PROFILE.name}</h1>
          <p className="inner-hero-subtitle">
            {DOCTOR_PROFILE.experienceHeadline} — Compassionate, result-oriented mental health care in Pune.
          </p>
        </div>
      </section>

      {/* Main Profile Section */}
      <section className="inner-section">
        <div className="container">
          <div className="doctor-ref-panel glass-surface reflective-border reveal-up">
            <div className="doctor-brain-bg" aria-hidden="true">
              <Brain size={240} strokeWidth={1} color="rgba(7, 89, 216, 0.08)" />
            </div>

            <div className="doctor-ref-grid">
              <TiltGlassCard maxTilt={5} className="doctor-portrait-card">
                <div className="doctor-portrait-inner">
                  <img
                    src={DOCTOR_PROFILE.portraitUrl}
                    alt={DOCTOR_PROFILE.portraitAlt}
                    width="380"
                    height="413"
                    className="doctor-portrait-photo"
                  />
                </div>
              </TiltGlassCard>

              <div style={{ position: 'relative', zIndex: 2 }}>
                <h2 className="section-heading">{DOCTOR_PROFILE.name}</h2>
                <div className="doctor-role-pill">
                  <span>{DOCTOR_PROFILE.subtitle} • Nearly {DOCTOR_PROFILE.experienceYears} Years Experience</span>
                </div>

                <p className="doctor-bio-text">{DOCTOR_PROFILE.bioPrimary}</p>
                <p className="doctor-bio-text" style={{ marginTop: '12px' }}>
                  {DOCTOR_PROFILE.bioSecondary}
                </p>

                <ul className="doctor-checklist">
                  {DOCTOR_PROFILE.specialties.map((item) => (
                    <li key={item} className="doctor-check-item">
                      <CheckCircle2 size={17} color="#0759D8" style={{ flexShrink: 0 }} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ marginTop: '26px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  <Link to={SITE_META.contactUrl} className="btn-primary">
                    <CalendarCheck size={16} aria-hidden="true" />
                    <span>Make An Appointment</span>
                  </Link>
                  <a href={SITE_META.primaryPhoneHref} className="btn-glass-light">
                    <Phone size={16} color="#0759D8" aria-hidden="true" />
                    <span>{SITE_META.primaryPhoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Credentials & Experience Highlights */}
          <div className="about-cards-grid stagger-grid" style={{ marginTop: '36px' }}>
            {CREDENTIAL_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <TiltGlassCard key={card.title} maxTilt={5} className="about-info-card glass-surface reflective-border stagger-card">
                  <div className="about-card-icon" aria-hidden="true">
                    <Icon size={22} color="#FFFFFF" />
                  </div>
                  <h3 className="about-card-title">{card.title}</h3>
                  <p className="about-card-desc">{card.desc}</p>
                </TiltGlassCard>
              );
            })}
          </div>

          {/* Areas Served (Preserved SEO Content) */}
          <div className="glass-surface reflective-border seo-areas-panel reveal-up" style={{ marginTop: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <MapPin size={16} color="#0759D8" aria-hidden="true" />
              <p style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--royal)' }}>
                Serving Patients Across Pune
              </p>
            </div>
            <p style={{ fontSize: '0.94rem', color: 'var(--text-muted)', lineHeight: 1.75 }}>
              {DOCTOR_PROFILE.seoSummary}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
              {DOCTOR_PROFILE.serviceAreas.map((area) => (
                <span key={area} className="area-chip">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Consultation Locations */}
      <ClinicLocations />

      {/* Healing Minds CTA Banner */}
      <section className="inner-section" style={{ paddingTop: '12px' }}>
        <div className="container">
          <div className="healing-banner reveal-up">
            <div className="healing-banner-visual" aria-hidden="true">
              <div className="healing-banner-glow" />
            </div>
            <div className="healing-banner-content">
              <h2 className="healing-banner-title">
                “Healing Minds,
                <br />
                Transforming Lives”
              </h2>
              <Link to={SITE_META.contactUrl} className="healing-banner-btn">
                <CalendarCheck size={17} color="#0759D8" aria-hidden="true" />
                <span>Make An Appointment</span>
                <ArrowRight size={16} color="#0759D8" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
