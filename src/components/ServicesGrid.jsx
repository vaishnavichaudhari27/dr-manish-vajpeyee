import {
  Activity,
  ArrowRight,
  Brain,
  CloudRain,
  HeartHandshake,
  Moon,
  ShieldPlus,
  Sparkles,
} from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { Link } from '../context/RouterContext';
import TiltGlassCard from './TiltGlassCard';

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

export default function ServicesGrid() {
  return (
    <section className="services-section" id="services">
      <div className="container">
        <div className="services-header-center reveal-up">
          <h2 className="section-heading">Our Services</h2>
          <p className="services-subtitle">
            Specialized Help For Your Psychological Health
          </p>
          <span className="services-accent-bar" aria-hidden="true" />
        </div>

        <div className="services-grid-ref stagger-grid">
          {SERVICES.map((service) => (
            <TiltGlassCard
              key={service.id}
              as="article"
              maxTilt={7}
              className="service-card-ref stagger-card"
            >
              <Link to={service.href} className="service-card-ref-link">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  width="300"
                  height="200"
                  className="service-card-ref-img"
                />
                <div className="service-card-ref-overlay" aria-hidden="true" />
                <div className="service-card-ref-content">
                  <div className="service-card-ref-icon">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <div className="service-card-ref-divider" aria-hidden="true" />
                  <div style={{ flex: 1 }}>
                    <h3 className="service-card-ref-title">{service.title}</h3>
                    <span className="service-card-ref-cta">
                      <span>Read More</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            </TiltGlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
