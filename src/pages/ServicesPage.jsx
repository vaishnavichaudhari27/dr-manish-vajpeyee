import {
  Activity,
  ArrowRight,
  Brain,
  CalendarCheck,
  CloudRain,
  HeartHandshake,
  Moon,
  ShieldPlus,
  Sparkles,
} from 'lucide-react';
import { SERVICES, SITE_META } from '../data/siteData';
import { Link } from '../context/RouterContext';
import ClinicLocations from '../components/ClinicLocations';
import TiltGlassCard from '../components/TiltGlassCard';

function ServiceIcon({ name }) {
  const props = { size: 22, color: '#45C9FF', 'aria-hidden': true };
  switch (name) {
    case 'cloud-rain':
      return <CloudRain {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'brain':
      return <Brain {...props} />;
    case 'shield-plus':
      return <ShieldPlus {...props} />;
    case 'activity':
      return <Activity {...props} />;
    case 'moon':
      return <Moon {...props} />;
    default:
      return <HeartHandshake {...props} />;
  }
}

export default function ServicesPage() {
  return (
    <>
      <section className="inner-hero">
        <div className="ambient-orb" style={{ width: '420px', height: '420px', background: 'rgba(7, 89, 216, 0.35)', top: '-120px', right: '-80px' }} aria-hidden="true" />
        <div className="ambient-orb" style={{ width: '320px', height: '320px', background: 'rgba(69, 201, 255, 0.16)', bottom: '-80px', left: '-60px' }} aria-hidden="true" />

        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Our Services</span>
          </nav>

          <div className="hero-pill-badge" style={{ marginTop: '14px' }}>
            <Sparkles size={15} color="#45C9FF" aria-hidden="true" />
            <span>SPECIALIZED PSYCHIATRIC CARE</span>
          </div>

          <h1 className="inner-hero-title">Our Services</h1>
          <p className="inner-hero-subtitle">
            Specialized help for your psychological health — personalized evaluation, counseling, and evidence-based treatment.
          </p>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="services-page-grid stagger-grid">
            {SERVICES.map((service) => (
              <TiltGlassCard key={service.id} as="article" maxTilt={6} className="service-page-card glass-surface reflective-border stagger-card">
                <Link to={service.href} className="service-page-media">
                  <img
                    src={service.image}
                    alt={service.alt}
                    loading="lazy"
                    width="300"
                    height="200"
                  />
                  <div className="service-page-media-overlay" aria-hidden="true" />
                  <div className="service-page-icon-badge">
                    <ServiceIcon name={service.icon} />
                  </div>
                </Link>

                <div className="service-page-body">
                  <h2 className="service-page-title">{service.title}</h2>
                  <p className="service-page-desc">{service.shortDesc}</p>
                  <Link to={service.href} className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.86rem', alignSelf: 'flex-start' }}>
                    <span>Read More</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </TiltGlassCard>
            ))}
          </div>
        </div>
      </section>

      <ClinicLocations />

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
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
